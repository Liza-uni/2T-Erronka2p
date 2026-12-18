# 2. Erronka — UniFlix (2. Taldea · SISA 1)

**UniFlix** streaming plataformaren enpresa-azpiegitura osoaren diseinua, ezarpena eta dokumentazio teknikoa (**SISA 1 — 2. Erronka**).

---

## Taldekideak eta moduluen banaketa

| Taldekidea | Modulu nagusia | Dokumentazioa |
| :--- | :--- | :--- |
| **Iñigo** | Sistema Eragileen Ezartzea (SEE) | [Sistemak_Dokumentazioa.md](Sistemak_Dokumentazioa.md) |
| **Unai** | Datu-baseak Kudeatzea (MySQL / MariaDB) | [DatuBaseak_Dokumentazioa.md](DatuBaseak_Dokumentazioa.md) |
| **Asier eta Dani** | Markatze Lengoaiak (Webgunea) | [Markatze_Dokumentazioa.md](Markatze_Dokumentazioa.md) · [UniFlix Webgunea ireki](2.Erronka%20Markatze/2T.html) |
| **Asier eta Dani** | Digitalizazioa (Digitalizazio Plana) | [`Digitalizazioa/`](Digitalizazioa/) *(dokumentu independentea)* |
| **Talde osoa** | Sareak Planifikatzea eta Administratzea | [Sareak_Dokumentazioa.md](Sareak_Dokumentazioa.md) |

---

## Azpiegituraren laburpena

| Zerbitzua / Ekipoa | Sarea | IP Helbidea | Oharrak |
| :--- | :--- | :--- | :--- |
| **MikroTik RB5009UG+S+IN** | WAN (VLAN 70) / IT Sarea | `192.168.70.9/24` · `192.168.2.126/25` | Bideratzaile nagusia (**NAT**) |
| **R1 — Linksys WRT54GL** | Bezeroak (`192.168.2.128/27`) | `192.168.2.129/27` | **EZ-NAT**, gehienez 20 ekipo |
| **R2 — Linksys WRT54GS** | Inprimagailuak Wi-Fi (`192.168.2.160/28`) | `192.168.2.161/28` | **EZ-NAT + Wi-Fi (`2T-SISA`)**, gehienez 10 ekipo |
| **Windows Server 2025 (`ARTABURU`)** | IT Sarea (`192.168.2.0/25`) | `192.168.2.3/25` | AD DS (`liza.local`), DNS, RAID 5, GPO, Backups, WSUS, WDS |
| **IsardVDI — Web Zerbitzaria** | Gelako Sarea (VLAN 70) | `192.168.70.59/24` | UniFlix webgune estatikoa (HTML, CSS, JS) |
| **MySQL / MariaDB Zerbitzaria** | Gelako / Enpresa Sarea | — | UniFlix datu-base erlazionala |

---

## Biltegiaren egitura

```text
2T-Erronka2/
├── README.md                       # Proiektuaren aurkibide nagusia
├── Sareak_Dokumentazioa.md         # Sareak moduluaren dokumentazioa
├── Sistemak_Dokumentazioa.md       # Sistema Eragileak moduluaren dokumentazioa
├── DatuBaseak_Dokumentazioa.md     # Datu-baseak moduluaren dokumentazioa
├── Markatze_Dokumentazioa.md       # Markatze Lengoaiak moduluaren dokumentazioa
├── 2.Erronka Markatze/             # UniFlix webgunearen kodea (HTML, CSS, JS, IMG)
├── Digitalizazioa/                 # Enpresaren Digitalizazio Plana (formatu profesionala)
├── Argazkiak Sareak/               # Sareak moduluaren ebidentziak
├── Argazkiak Sistemak/             # Sistema Eragileak moduluaren ebidentziak
└── Argazkiak DatuBaseak/           # Datu-baseak moduluaren ebidentziak
```

---

## Erronkaren ebaluazioa — Hobekuntza eremuak

| Atala | Balorazioa eta hobekuntza-proposamenak |
| :--- | :--- |
| **Denborak** | *(Amaieran betetzeko)* |
| **Baliabideak** | *(Amaieran betetzeko)* |
| **Erronka bera** | *(Amaieran betetzeko)* |
| **Irakasle-taldea** | *(Amaieran betetzeko)* |
| **Ikasle-taldea** | *(Amaieran betetzeko)* |

---

## Webgunea eta GitHub Pages

- **GitHub Pages (Dokumentazioa):** [liza-uni.github.io/2T-Erronka2p](https://liza-uni.github.io/2T-Erronka2p/)
- **UniFlix Webgunea (GitHub Pages):** [UniFlix ireki](https://liza-uni.github.io/2T-Erronka2p/2.Erronka%20Markatze/2T.html)
- **Web Zerbitzaria (IsardVDI):** `http://192.168.70.59`
