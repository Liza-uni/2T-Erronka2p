# Sareak Planifikatzea eta Administratzea — Erronka 2

Dokumentu honetan **Erronka 2** proiekturako diseinatutako sare-azpiegitura osoa, **VLSM (maskara dinamikoa)** helbideratzea eta hiru bideratzaileen konfigurazio zehatza dokumentatzen dira: **MikroTik RB5009UG+S+IN** (NAT aktibatuta), **R1 — Linksys WRT54GL** (NAT gabe) eta **R2 — Linksys WRT54GS** (NAT gabe + Wi-Fi).

---

## 1. Sare-arkitektura eta VLSM helbideratzea

Enpresaren azpiegitura **4 sare desberdinetan** eta **3 bideratzailetan** banatu da, sare bakoitzaren ekipo-kopuruaren araberako maskara dinamikoa (VLSM) aplikatuz:

- **MikroTik RB5009UG+S+IN (NAT aktibatuta):** gelako sarearekin (`Gelako Sarea`, VLAN 70) lotura egiten du, Internetera eta **IsardVDI** zerbitzarira irteera emanez, eta **IT sarea** kudeatzen du (bertan dago Windows Server domeinu-kontrolatzailea).
- **R1 — Linksys WRT54GL (EZ-NAT):** **Bezeroak** sare kableatua kudeatzen du (gehienez 20 ekipo).
- **R2 — Linksys WRT54GS (EZ-NAT + Wi-Fi):** **Inprimagailuak** haririk gabeko sarea (`2T-SISA`) kudeatzen du (gehienez 10 ekipo, inprimagailua eta mugikorrak barne).

### 1.1. Azpisareen taula (VLSM)

| Sarea | Bideratzailea | Gehieneko ekipoak | Sare-helbidea | Maskara | Helbide erabilgarriak | Broadcast | Atebidea (Gateway) |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| **Gelako Sarea (WAN / VLAN 70)** | MikroTik (`ether1`) | Gelakoa | `192.168.70.0/24` | `255.255.255.0` | `.1` – `.254` | `.255` | `192.168.70.254` |
| **IT Sarea** | MikroTik (`bridge`) | 100 | `192.168.2.0/25` | `255.255.255.128` | `.1` – `.126` (126) | `.127` | `192.168.2.126` |
| **Bezeroak Sarea** | R1 — Linksys WRT54GL | 20 | `192.168.2.128/27` | `255.255.255.224` | `.129` – `.158` (30) | `.159` | `192.168.2.129` |
| **Inprimagailuak (Wi-Fi)** | R2 — Linksys WRT54GS | 10 | `192.168.2.160/28` | `255.255.255.240` | `.161` – `.174` (14) | `.175` | `192.168.2.161` |

### 1.2. IP finkoen eta DHCP tarteen esleipena

- **MikroTik (WAN — `ether1`, VLAN 70):** `192.168.70.9/24` (PE: `192.168.70.254`)
- **IsardVDI — Web Zerbitzaria (VLAN 70):** `192.168.70.59/24` (PE: `192.168.70.254`)
- **MikroTik (LAN — `bridge`):** `192.168.2.126/25` | DHCP tartea: `192.168.2.20` – `192.168.2.120`
- **Windows Server (AD DS / DNS / WSUS / WDS):** `192.168.2.3/25` (PE: `192.168.2.126`)
- **R1 — Linksys WRT54GL:** WAN `192.168.2.1/25` (PE: `192.168.2.126`) | LAN `192.168.2.129/27` | DHCP: `192.168.2.130` – `192.168.2.149` (20 erabiltzaile)
- **R2 — Linksys WRT54GS:** WAN `192.168.2.2/25` (PE: `192.168.2.126`) | LAN `192.168.2.161/28` | DHCP: `192.168.2.162` – `192.168.2.171` (10 erabiltzaile)

### 1.3. Topologiaren eskema

![Sarearen eskema](Argazkiak%20Sareak/12%20Eskema.png)

---

## 2. MikroTik RB5009UG+S+IN bideratzaile nagusia (NAT)

### 2.1. WinBox bidezko hasierako sarbidea

Bideratzailea konfiguratzeko **WinBox 4.5** tresna erabili da. Hasieran ekipoaren MAC helbidea (`04:F4:1C:8D:2B:A7`) detektatu da *Neighbors* fitxan (`bridge/ether4` portutik konektatuta), RouterOS **7.18.2 (stable)** bertsioarekin eta `admin` erabiltzailearekin saioa hasiz.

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

Interfazeetan esleitutako IP helbideak eta sareak egiaztatu dira:

- `192.168.70.9/24` → `ether1` (Gelako Sarea / WAN)
- `192.168.2.126/25` → `bridge` (IT sarea / LAN)

![IP Address List](Argazkiak%20Sareak/3%20Address%20list.png)

---

### 2.4. Interfazeen egoera (`Interfaces`)

`Interfaces` leihoan `bridge` eta `ether1` (WAN) martxan (`R` — *Running*) daudela egiaztatu da, eta `ether2`–`ether8` portuak `bridge` barruan esklabo (`S` — *Slave*) gisa konfiguratuta daude (bertan konektatzen dira R1, R2, Windows Server eta IT ekipoak).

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

Barneko azpisare guztietatik gelako sarera, **IsardVDI**-ra eta Internetera irteteko **Source NAT (`srcnat`)** araua konfiguratu da `WAN` interfaze-zerrendarako (`ether1`), **`masquerade`** ekintzarekin. Horrela, barneko sare guztiek MikroTik-en WAN IParen (`192.168.70.9`) atzetik irteten dute.

![NAT araua General fitxa](Argazkiak%20Sareak/7%20NAT%20RULE%20WAN.png)

![NAT araua Action Masquerade](Argazkiak%20Sareak/8%20Action%20Masquerade.png)

---

### 2.8. Bideratze-taula eta bide estatikoak (`IP → Routes`)

`IP → Routes` atalean barneko azpisare guztien arteko komunikazioa eta kanpoko irteera bermatzeko bideak ezarri dira:

- **Bide lehenetsia (Default Route):** `0.0.0.0/0` → `192.168.70.254` (`AS` — *Active Static*, gelako sarearen eta Interneten irteerarako).
- **R1 (Linksys WRT54GL — Bezeroak sarea) bide estatikoa:** `192.168.2.128/27` → `192.168.2.1` (`AS` — *Active Static*).
- **R2 (Linksys WRT54GS — Inprimagailuak sarea) bide estatikoa:** `192.168.2.160/28` → `192.168.2.2` (`AS` — *Active Static*).
- **Zuzenean konektatutako sareak (`DAC`):** `192.168.2.0/25` (`bridge`) eta `192.168.70.0/24` (`ether1`).

![Routes taula](Argazkiak%20Sareak/9%20Routes.png)

---

### 2.9. Suebaki-araua barne-trafikorako (`IP → Firewall → Filter Rules`)

Barneko hiru azpisareen artean (`192.168.2.0/25`, `192.168.2.128/27` eta `192.168.2.160/28`) bideratze asimetrikoa gertatzen denez (`bridge` berean daudelako R1, R2 eta IT ekipoak), MikroTik-en lehenetsitako `defconf: drop invalid` arauak itzulera-paketeak baztertzen zituen.

Hori konpontzeko, suebakiko **`forward`** katean arau berri bat sortu da (**`#5`**, `defconf: drop invalid` arauaren gainetik jarrita):

- **Chain:** `forward`
- **Src. Address:** `192.168.2.0/24` *(barneko 3 azpisareak biltzen dituen laburpena)*
- **Dst. Address:** `192.168.2.0/24`
- **Action:** `accept`

![Firewall araua barne trafikorako](Argazkiak%20Sareak/10%20Firewall%20ean%20ruta%20sortu%20eta%20defconf%20drop%20all%20en%20ga%C3%B1etik%20jarri.png)

---

### 2.10. IT sareko ekipoaren IP egiaztapena (`ipconfig`)

MikroTik-en LAN portura konektatutako Windows ekipo batean `ipconfig` komandoa exekutatu da, DHCP zerbitzariak parametro zuzenak esleitzen dituela egiaztatzeko:

- **IPv4 helbidea:** `192.168.2.120`
- **Azpisare-maskara:** `255.255.255.128` (`/25`)
- **Atebide lehenetsia:** `192.168.2.126`

![IT ekipoko IP egiaztapena](Argazkiak%20Sareak/11%20ekipoko%20IP-a.png)

---

## 3. R1 — Linksys WRT54GL bideratzailea (`Bezeroak Sarea`, EZ-NAT)

R1 bideratzailea (`Linksys WRT54GL`, Firmware `v4.30.18`) MikroTik-en **`ether2`** portura konektatu da bere **WAN** portutik, **Bezeroak** azpisarea (`192.168.2.128/27`) kudeatzeko.

### 3.1. Internet / WAN konfigurazioa (`Setup → Basic Setup`)

- **Internet Connection Type:** `Static IP`
- **Internet IP Address:** `192.168.2.1`
- **Subnet Mask:** `255.255.255.128`
- **Gateway:** `192.168.2.126`
- **Static DNS 1:** `8.8.8.8`

![R1 Internet WAN konfigurazioa](Argazkiak%20Sareak/Linksys/1%20Internet.png)

---

### 3.2. Sare lokala eta DHCP zerbitzaria (`Network Setup`)

- **Local IP Address:** `192.168.2.129`
- **Subnet Mask:** `255.255.255.224` (`/27`)
- **DHCP Server:** `Enable`
- **Starting IP Address:** `192.168.2.130`
- **Maximum Number of DHCP Users:** `20` (`192.168.2.130` – `192.168.2.149`)

![R1 LAN eta DHCP konfigurazioa](Argazkiak%20Sareak/Linksys/2%20Network.png)

---

### 3.3. NAT desaktibatzea — EZ-NAT (`Setup → Advanced Routing`)

Bideratzailea NAT gabe lan egin dezan, **Operating Mode** parametroa `Gateway`-tik **`Router`** modura aldatu da.

![R1 EZ-NAT Router modua](Argazkiak%20Sareak/Linksys/3%20Gateway-tik%20router%20era%20ez-nat%20izateko.png)

---

### 3.4. Wi-Fi interfazea desaktibatzea (`Wireless`)

Bezeroen sarea kable bidezkoa denez (eta haririk gabeko sarbidea R2 bideratzailean zentralizatzen denez), **Wireless Network Mode** aukera **`Disabled`** egoeran jarri da segurtasuna handitzeko.

![R1 Wi-Fi desaktibatuta](Argazkiak%20Sareak/Linksys/4%20Wifia%20kendu.png)

---

### 3.5. Suebakia eta WAN eskaerak (`Security → Firewall`)

Azpisareen arteko komunikazioa eta `ping` probak ahalbidetzeko:

- **Firewall Protection (SPI):** `Disable`
- **Block Anonymous Internet Requests:** desmarkatuta

![R1 Firewall desaktibatuta](Argazkiak%20Sareak/Linksys/5%20Firewall%20kendu%20eta%20Block%20anonymous%20request.png)

---

### 3.6. Bezero-ekipoaren DHCP egiaztapena (`ipconfig`)

R1 bideratzailearen LAN portura konektatutako ekipoak honako parametroak jaso ditu DHCP bidez:

- **IPv4 helbidea:** `192.168.2.130`
- **Azpisare-maskara:** `255.255.255.224` (`/27`)
- **Atebide lehenetsia:** `192.168.2.129`

![R1 Bezero ekipoko DHCP egiaztapena](Argazkiak%20Sareak/Linksys/6%20DHCP.png)

---

## 4. R2 — Linksys WRT54GS bideratzailea (`Inprimagailuak Sarea — Wi-Fi`, EZ-NAT)

R2 bideratzailea (`Linksys WRT54GS`, Firmware `v1.50.9`) MikroTik-en **`ether3`** portura konektatu da bere **WAN** portutik, **Inprimagailuak** azpisarea (`192.168.2.160/28`) eta enpresako **Wi-Fi** sarea kudeatzeko.

### 4.1. Internet / WAN konfigurazioa (`Setup → Basic Setup`)

- **Internet Connection Type:** `Static IP`
- **Internet IP Address:** `192.168.2.2`
- **Subnet Mask:** `255.255.255.128`
- **Gateway:** `192.168.2.126`
- **Static DNS 1:** `8.8.8.8`

![R2 Internet WAN konfigurazioa](Argazkiak%20Sareak/Linksys2/1%20Internet.png)

---

### 4.2. Sare lokala eta DHCP zerbitzaria (`Network Setup`)

- **Local IP Address:** `192.168.2.161`
- **Subnet Mask:** `255.255.255.240` (`/28`)
- **DHCP Server:** `Enable`
- **Maximum Number of DHCP Users:** `10` (`192.168.2.162` – `192.168.2.171`)

![R2 LAN eta DHCP konfigurazioa](Argazkiak%20Sareak/Linksys2/2%20Network.png)

---

### 4.3. Wi-Fi sarearen konfigurazioa eta segurtasuna (`Wireless`)

Haririk gabeko sarea inprimagailuak eta gailu mugikorrak konektatzeko konfiguratu da:

- **Wireless Network Mode:** `Mixed`
- **SSID (Sarearen izena):** `2T-SISA`
- **Wireless Channel:** `11 - 2.462GHz`
- **SSID Broadcast:** `Enable`
- **Security Mode:** `WPA2 Personal`
- **WPA Algorithms:** `AES`
- **WPA Shared Key:** `ArtaburuSISA`
- **Group Key Renewal:** `3600 seconds`

![R2 Wi-Fi oinarrizko ezarpenak](Argazkiak%20Sareak/Linksys2/3%20Wifia.png)

![R2 Wi-Fi segurtasuna WPA2-AES](Argazkiak%20Sareak/Linksys2/4%20Segurtasuna%20wifia.png)

---

### 4.4. NAT desaktibatzea — EZ-NAT (`Setup → Advanced Routing`)

R1 bideratzailean bezala, **Operating Mode** parametroa **`Router`** moduan ezarri da NAT desaktibatzeko.

![R2 EZ-NAT Router modua](Argazkiak%20Sareak/Linksys2/5%20Gateway%20a%20Router%20para%20desactivar%20nat.png)

---

### 4.5. WAN ping eskaerak baimentzea (`Security → Firewall`)

Azpisareen arteko komunikazioa eta `ping` probak baimentzeko **`Block Anonymous Internet Requests`** aukera desmarkatu da.

![R2 Block Anonymous Internet Requests desmarkatuta](Argazkiak%20Sareak/Linksys2/6%20Block%20anonymous%20internet%20request%20desmarkatu%20%28Ping%20egin%20ahal%20izateko%29.png)

---

### 4.6. Inprimagailuak sareko DHCP egiaztapena (`ipconfig`)

R2 bideratzailean konektatutako ekipoak honako parametroak jaso ditu DHCP bidez:

- **IPv4 helbidea:** `192.168.2.162`
- **Azpisare-maskara:** `255.255.255.240` (`/28`)
- **Atebide lehenetsia:** `192.168.2.161`

![R2 DHCP egiaztapena](Argazkiak%20Sareak/Linksys2/7%20DHCP.png)

---

## 5. Mercusys AC12 sarbide-puntua (AP modua — Wi-Fi sistema)

R2 bideratzaileak (`Linksys WRT54GS`) haririk gabeko irrati zaharra zuenez eta mugikor modernoekin DHCP arazoak ematen zituenez, **Mercusys AC12** gailua **Access Point (AP) moduan** konfiguratu da eta R2 bideratzailearen LAN portu batera konektatu da. Horrela, enuntziatuak eskatzen duen sarbide-puntu dedikatua (*"Unify edo beste AP bat"*) betetzen da, NAT gehigarririk sortu gabe eta R2-ren `192.168.2.160/28` azpisarearen barruan lan eginez.

### 5.1. Funtzionamendu-modua (`System → Operation Mode`)

- **Operation Mode:** `Access Point Mode (Current)`

![Mercusys AC12 AP modua](Argazkiak%20Sareak/14%20AP%20mode.png)

### 5.2. Haririk gabeko sarearen konfigurazioa (`Wireless`)

- **Banda:** `2.4GHz` (`Enable`)
- **SSID (Sarearen izena):** `2T-SISA`
- **Security:** `WPA/WPA2-Personal` (`WPA2-PSK` / `AES`)
- **Password:** `PrietoSISA1`
- **Transmit Power:** `High` | **Mode:** `802.11b/g/n mixed`

![Mercusys AC12 Wi-Fi konfigurazioa](Argazkiak%20Sareak/13%20Mercusys%20wifi.png)

---

## 6. IsardVDI Web Zerbitzariaren integrazioa (Cloud — VLAN 70)

**IsardVDI** plataforman (`cloud.uni.eus`) **Ubuntu 20.04.3 LTS** makina birtuala (`2 Erronka`) sortu eta enpresaren **Gelako Sarean (VLAN 70)** integratu da, bertan **UniFlix** webgune estatikoa ostatatzeko.

### 6.1. IP estatikoaren konfigurazioa (Netplan)

`enp1s0` interfazea Netplan bidez konfiguratu da IP estatikoarekin:

- **IP helbidea:** `192.168.70.59/24`
- **Atebidea (Gateway):** `192.168.70.254`
- **DNS zerbitzariak:** `8.8.8.8`, `1.1.1.1`

`sudo netplan apply` exekutatu ondoren, `ip a` komandoarekin `enp1s0` interfazea **`UP`** egoeran eta `192.168.70.59/24` helbidearekin dagoela egiaztatu da:

![IsardVDI Ubuntu ip a egiaztapena](Argazkiak%20Sareak/ISARD/1%20ip%20a.png)

### 6.2. Apache2 web zerbitzaria eta UniFlix webgunea

1. **Apache2** instalatu eta martxan jarri da (`sudo apt update && sudo apt install apache2 -y`).
2. **UniFlix** webgunearen fitxategiak (`index.html`, gainontzeko `.html` eta `.js` fitxategiak, `CSS/` eta `IMG/` karpetak) `/var/www/html/` karpetara igo dira.
3. Apache zerbitzariak baliabide guztiak ondo zerbitzatzeko baimenak esleitu dira (`sudo chown -R www-data:www-data /var/www/html` eta `sudo chmod -R 755 /var/www/html`).
4. MikroTik bideratzailearen NAT konfigurazioari esker, barneko azpisare guztietatik (**IT**, **Bezeroak** eta **Inprimagailuak Wi-Fi**) **`http://192.168.70.59`** helbidera zuzenean sar daiteke.

---

## 7. Konektibitate-probak eta Wireshark bidezko egiaztapenak

Azpiegitura osoa martxan jarri ondoren, **Wireshark** bidez (`icmp` iragazkiarekin) barneko azpisareen arteko komunikazioa (`EZ-NAT`) eta **IsardVDI** zerbitzarirako konexioa (`NAT`) egiaztatu dira.

### 7.1. Azpisareen arteko `ping` eta EZ-NAT egiaztapena (IT ↔ Bezeroak / Inprimagailuak)

IT sareko ekipo batetik (`192.168.2.120`) bi azpisareetako ekipoetara `ping` probak egin dira:

- **Inprimagailuak / Wi-Fi sarea (R2):** `192.168.2.120` ↔ `192.168.2.168` (`Echo request` eta `Echo reply`, `ttl=127`).
- **Bezeroak sarea (R1):** `192.168.2.120` ↔ `192.168.2.131` (`Echo request` eta `Echo reply`, `ttl=127`).

Kapturan argi ikusten da erantzun-paketeak azpisare bakoitzeko **benetako IP pribatuekin** itzultzen direla (`.168` eta `.131`), eta MikroTik bideratzaileak (`192.168.2.126`) bideratze-eskaerak kudeatzen dituela (`ICMP Redirect`), horrela R1 eta R2 bideratzaileak **NAT gabe (`EZ-NAT`)** lanean ari direla frogatuz.

![Wireshark ping IT saretik R1 eta R2 sareetara](Argazkiak%20Sareak/Wreshark/1%20ping%20mikrotiketik%20beste%202%20sareetara.png)

---

### 7.2. IsardVDI zerbitzarirako konexioaren egiaztapena (NAT — VLAN 70)

IT sareko ekipotik (`192.168.2.120`) **IsardVDI** plataformako Ubuntu web zerbitzarira (`192.168.70.59`, VLAN 70) `ping` proba egin da. Pakete guztiek `Echo (ping) reply` erantzun zuzena jaso dute (`ttl=63`, Linux zerbitzaria MikroTik bideratzailearen NAT irteeraren bidez), barneko sareetatik Cloud sistemara eta **UniFlix** webgunera (`http://192.168.70.59`) sarbide osoa dagoela egiaztatuz.

![Wireshark ping IsardVDI zerbitzarira](Argazkiak%20Sareak/Wreshark/2%20ping%20isard.png)
