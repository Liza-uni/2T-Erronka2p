# Sareak Planifikatzea eta Administratzea — Erronka 2

Dokumentu honetan **Erronka 2** proiekturako diseinatutako sare-azpiegitura, VLSM (maskara dinamikoa) helbideratzea eta **MikroTik RB5009UG+S+IN** bideratzaile nagusiaren konfigurazio osoa dokumentatzen dira.

---

## 1. Sare-arkitektura eta VLSM helbideratzea

Enpresaren azpiegitura **4 sare desberdinetan** eta **3 bideratzailetan** banatu da:

- **MikroTik RB5009UG+S+IN (NAT aktibatuta):** gelako sarearekin (`Gelako Sarea`) lotura egiten du eta **IT sarea** kudeatzen du (bertan kokatuko da Windows Server domeinu-kontrolatzailea ere).
- **R1 — D-Link (NAT gabe):** **Bezeroak** sarea kudeatzen du (gehienez 20 ekipo).
- **R2 — Linksys (NAT gabe):** **Inprimagailuak (Wi-Fi)** sarea kudeatzen du (gehienez 10 ekipo).

### 1.1. Azpisareen taula (VLSM)

| Sarea | Bideratzailea | Gehieneko ekipoak | Sare-helbidea | Maskara | Helbide erabilgarriak | Broadcast | Atebidea (Gateway) |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| **Gelako Sarea (WAN)** | MikroTik (`ether1`) | Gelakoa | `192.168.70.0/24` | `255.255.255.0` | `.1` – `.254` | `.255` | `192.168.70.254` |
| **IT Sarea** | MikroTik (`bridge`) | 100 | `192.168.2.0/25` | `255.255.255.128` | `.1` – `.126` (126) | `.127` | `192.168.2.126` |
| **Bezeroak Sarea** | R1 — D-Link | 20 | `192.168.2.128/27` | `255.255.255.224` | `.129` – `.158` (30) | `.159` | `192.168.2.129` |
| **Inprimagailuak (Wi-Fi)** | R2 — Linksys | 10 | `192.168.2.160/28` | `255.255.255.240` | `.161` – `.174` (14) | `.175` | `192.168.2.161` |

### 1.2. IP finkoen esleipena

- **MikroTik (WAN — `ether1`, VLAN 70):** `192.168.70.9/24` (PE: `192.168.70.254`)
- **IsardVDI — Web Zerbitzaria (VLAN 70):** `192.168.70.59/24` (PE: `192.168.70.254`)
- **MikroTik (LAN — `bridge`):** `192.168.2.126/25`
- **R1 — D-Link (WAN):** `192.168.2.1/25` (PE: `192.168.2.126`)
- **R2 — Linksys (WAN):** `192.168.2.2/25` (PE: `192.168.2.126`)
- **Windows Server (AD DS / DNS / WSUS / WDS):** `192.168.2.3/25` (PE: `192.168.2.126`)
- **DHCP tartea (IT ekipoak):** `192.168.2.20` – `192.168.2.120`

### 1.3. Topologiaren eskema

![Sarearen eskema](Argazkiak%20Sareak/11%20Eskema.png)

---

## 2. MikroTik RB5009UG+S+IN bideratzailearen konfigurazioa

### 2.1. WinBox bidezko hasierako sarbidea

Bideratzailearekin konektatzeko **WinBox 4.5** tresna erabili da. Hasieran ekipoaren MAC helbidea (`04:F4:1C:8D:2B:A7`) detektatu da *Neighbors* fitxan (`bridge/ether4` portutik konektatuta), RouterOS **7.18.2 (stable)** bertsioarekin eta `admin` erabiltzailearekin saioa hasiz.

![WinBox bidezko konexioa](Argazkiak%20Sareak/1%20%28WinBox%29.png)

---

### 2.2. Oinarrizko konfigurazioa (Quick Set)

**Quick Set** leihoan bideratzailearen oinarrizko parametroak ezarri dira `Router` moduan:

- **Internet (WAN — `Eth1`):**
  - *Address Acquisition:* `Static`
  - *IP Address:* `192.168.70.9`
  - *Netmask:* `255.255.255.0 (/24)`
  - *Gateway:* `192.168.70.254`
  - *DNS Servers:* `8.8.8.8`
- **Local Network (LAN — IT sarea):**
  - *IP Address:* `192.168.2.126`
  - *Netmask:* `255.255.255.128 (/25)`
  - *DHCP Server:* aktibatuta (`192.168.2.20-192.168.2.120`)
  - *NAT:* aktibatuta

![Quick Set konfigurazioa](Argazkiak%20Sareak/2%20%28WinBox%20Konfig%29.png)

---

### 2.3. IP helbideen zerrenda (`IP → Addresses`)

Interfazeetan esleitutako IP helbideak eta sareak `IP → Addresses` atalean ikus daitezke:

- `192.168.70.9/24` → `ether1` (Gelako Sarea / WAN)
- `192.168.2.126/25` → `bridge` (IT sarea / LAN)

![IP Address List](Argazkiak%20Sareak/3%20Address%20list.png)

---

### 2.4. Interfazeen egoera (`Interfaces`)

`Interfaces` leihoan ikusten da `bridge` eta `ether1` (WAN) interfazeak martxan (`R` — *Running*) daudela, eta `ether2`–`ether8` portuak `bridge` barruan esklabo (`S` — *Slave*) gisa konfiguratuta daudela.

![Interfazeen zerrenda](Argazkiak%20Sareak/4%20Interfaces.png)

---

### 2.5. DHCP zerbitzaria (`IP → DHCP Server`)

IT sareko ekipoek IP helbidea automatikoki jasotzeko `dhcp1` zerbitzaria aktibatu da `bridge` interfazean, `dhcp` helbide-poolarekin (`192.168.2.20` – `192.168.2.120`) eta `00:30:00`-ko *Lease Time*-arekin.

![DHCP zerbitzaria](Argazkiak%20Sareak/5%20DHCP.png)

---

### 2.6. DNS ezarpenak (`IP → DNS`)

Izen-ebazpena bermatzeko `8.8.8.8` DNS zerbitzaria ezarri da eta **`Allow Remote Requests`** aukera aktibatu da sare lokaletik egindako DNS eskaerak bideratzeko.

![DNS konfigurazioa](Argazkiak%20Sareak/6%20DNS.png)

---

### 2.7. NAT konfigurazioa (`IP → Firewall → NAT`)

Sare pribatuetatik gelako sarera eta Internetera irteteko **Source NAT (`srcnat`)** araua konfiguratu da `WAN` interfaze-zerrendarako (`ether1`), **`masquerade`** ekintzarekin. Horri esker, barneko azpisare guztiek MikroTik-en WAN IParen (`192.168.70.9`) atzetik irteten dute.

![NAT araua General fitxa](Argazkiak%20Sareak/7%20NAT%20RULE%20WAN.png)

![NAT araua Action Masquerade](Argazkiak%20Sareak/8%20Action%20Masquerade.png)

---

### 2.8. Bideratze-taula eta bide estatikoak (`IP → Routes`)

`IP → Routes` atalean hurrengo bideak konfiguratu dira:

- **Bide lehenetsia (Default Route):** `0.0.0.0/0` → `192.168.70.254` (`AS` — *Active Static*, gelako sarearen eta Interneten irteerarako).
- **D-Link (R1 — Bezeroak sarea) bide estatikoa:** `192.168.2.128/27` → `192.168.2.1` (`AS` — *Active Static*).
- **Linksys (R2 — Inprimagailuak sarea) bide estatikoa:** `192.168.2.160/28` → `192.168.2.2` (`AS` — *Active Static*).
- **Konektatutako sareak (`DAC`):** `192.168.2.0/25` (`bridge`) eta `192.168.70.0/24` (`ether1`).

![Routes taula](Argazkiak%20Sareak/9%20Routes.png)

---

### 2.9. Bezero-ekipoaren IP egiaztapena (`ipconfig`)

MikroTik-en LAN portura konektatutako Windows ekipo batean `ipconfig` komandoa exekutatu da, DHCP zerbitzariak parametro zuzenak esleitzen dituela egiaztatzeko:

- **IPv4 helbidea:** `192.168.2.120`
- **Azpisare-maskara:** `255.255.255.128` (`/25`)
- **Atebide lehenetsia:** `192.168.2.126`

![Ekipoaren IP egiaztapena ipconfig bidez](Argazkiak%20Sareak/10%20ekipoko%20IP-a.png)

---

## 3. Osatzeke dauden urratsak (errubrikaren jarraipena)

- [ ] **R1 (D-Link — NAT gabe):** `Bezeroak` sarearen (`192.168.2.128/27`) konfigurazioa eta kapturak.
- [ ] **R2 (Linksys — NAT gabe) + Wi-Fi sistema aurreratua:** `Inprimagailuak` sarearen (`192.168.2.160/28`) eta mugikorren integrazioaren konfigurazioa eta kapturak.
- [ ] **Konektibitate-probak:** `ping` probak azpisare guztien artean, Internetera, MySQL zerbitzarira eta **Isard**-era.
- [ ] **Wireshark kapturak:** trafikoaren eta NAT / EZ-NAT funtzionamenduaren ebidentziak.
