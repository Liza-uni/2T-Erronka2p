# Sistema Eragileen Ezartzea (SEE) — Erronka 2

Dokumentu honetan **UniFlix** enpresaren domeinu-zerbitzariaren (**Windows Server 2025 — `ARTABURU`**, IP `192.168.2.3/25`, domeinua `liza.local`) konfigurazio osoa, probak, ebidentziak eta prozesuan zehar konpondutako gorabeherak dokumentatzen dira.

---

## 1. Zerbitzari birtualizatua eta RAID 5 sistema (I.E. 3)

### 1.1. Birtualizazioa eta RAID 5 sorrera
Zerbitzaria **VMware Workstation** bidez birtualizatu da (**Windows Server 2025**, `ARTABURU` izenarekin eta `192.168.2.3/25` IP finkoarekin, atebidea `192.168.2.126`).

Datuen hutsegite-tolerantzia bermatzeko, **3 disko birtual berdin** gehitu zaizkio makina birtualari eta **Diskoen kudeatzailea** (*Administración de discos*) erabiliz **RAID 5** bolumena (`E: — RAID 5`) sortu da NTFS fitxategi-sistemarekin.

![Disko berriak eta RAID 5 egoera osasuntsuan](Argazkiak%20Sistemak/01_raid5_osasuntsu.png)

### 1.2. Disko baten hutsegite-proba eta konponketa
RAID 5 sistemak disko baten galera jasaten duela egiaztatzeko, prozedura hau burutu da:
1. `E:` bolumenean proba-fitxategi bat sortu da.
2. Makina birtuala itzali eta VMware-ren ezarpenetatik RAID 5 osatzen duten 3 diskoetako **bat kendu** da, disko fisiko baten matxura simulatuz.
3. Zerbitzaria berriz piztean, Diskoen kudeatzailean bolumena **Redundancia con errores** (*Failed Redundancy*) egoeran eta disko bat **Falta** (*Missing*) gisa agertu da; hala ere, `E:` bolumeneko fitxategia irakurgarri eta osorik mantendu da.

![RAID 5 disko hutsegitea eta datuak osorik](Argazkiak%20Sistemak/02_raid5_hutsegitea.png)

4. Ondoren, tamaina bereko **disko berri bat** gehitu da VMware-n, linean jarri eta hasieratu da, eta bolumenaren gainean **Reparar volumen…** erabiliz RAID 5-a berriro sinkronizatu da egoera **Correcto (Healthy)** berreskuratu arte.

![RAID 5 konponduta eta osasuntsu](Argazkiak%20Sistemak/03_raid5_konponduta.png)

---

## 2. Babeskopien plana, automatizazioa eta berreskuratzea (I.E. 3)

### 2.1. Babeskopia automatizatuaren konfigurazioa
**Copias de seguridad de Windows Server** (*Windows Server Backup*) ezaugarria instalatu da. Informazioa leku seguru eta bereizi batean gordetzeko, **20 GB-ko disko dedikatu gehigarri bat** (`Disco 4`) gehitu da VMware-n, sistema-diskotik (`C:`) eta RAID 5-etik (`E:`) bereizita.

- **Babestutako edukia:** `E:\Partekatuak` (enpresaren karpeta zentralizatu guztiak).
- **Automatizazioa:** egunero programatuta (*Programar copia de seguridad*), kopia osoa/inkrementala automatikoki egiteko.
- **Segurtasun-oharra:** babeskopietarako disko dedikatu gisa konfiguratzean, Windows Server-ek diskoa `Artabur <data> DISK_01` izenarekin formateatzen du eta **unitate-letra kentzen dio nahita**, Fitxategi Esploratzailetik ez agertzeko eta nahigabeko ezabaketen edo ransomware-aren aurrean babesteko.

![Babeskopia programatuta eta disko dedikatua](Argazkiak%20Sistemak/04_backup_programatuta.png)

### 2.2. Berreskuratze-proba
Planak benetan funtzionatzen duela egiaztatzeko:
1. Eskuzko exekuzio bat burutu da (*Hacer copia de seguridad una vez…*) egoera **Completado** lortuz.
2. `E:\Partekatuak\IT` karpetako proba-fitxategia ezabatu da (zakarrontzia hustuz).
3. **Recuperar…** morroiaren bidez, babeskopiatik fitxategia bere **jatorrizko kokapenean** berreskuratu da eta osorik itzuli dela egiaztatu da.

![Babeskopiaren berreskuratze-proba](Argazkiak%20Sistemak/05_backup_berreskuratzea.png)

---

## 3. Enpresaren domeinua, DNS eta bezeroen integrazioa (I.E. 4)

### 3.1. AD DS, DNS eta bezeroen batasuna
**Active Directory Domain Services (AD DS)** eta **DNS** rolak konfiguratuta daude **`liza.local`** domeinuarekin (`ARTABURU` zerbitzaria, `192.168.2.3`). Bezero-ekipoa (`BEZEROA`, `192.168.2.4`) domeinura batu da eta domeinuko erabiltzaileekin saioa hasteko gaitasuna egiaztatu da.

![DNS kontsola liza.local eremuarekin](Argazkiak%20Sistemak/06_dns_domeinua.png)

> **Konpondutako gorabehera (DNS eta Netlogon):** Zerbitzariaren IPa eguneratzean `liza.local` eremuko AD karpetak (`_sites`, `_tcp`, `_udp`, `DomainDnsZones`, `ForestDnsZones`) desagertu ziren eta ez ziren birsortzen. Kausa aztertzean ikusi zen `liza.local` eremuan **Actualizaciones dinámicas** aukera `Ninguna` egoeran zegoela. **`Solo seguras`** baliora aldatu, `ipconfig /registerdns` eta `nltest /dsregdns` exekutatu, eta **Netlogon** zerbitzua berrabiaraziz (`net stop netlogon` / `net start netlogon`) Active Directory-ko erregistro guztiak automatikoki birsortu ziren.

---

## 4. Erabiltzaileak, taldeak eta Antolakuntza Unitateak — UA (I.E. 4)

### 4.1. Egitura logikoa eta AGDLP irizpidea
Baliabideak eta GPOak modu garbi eta profesionalean kudeatzeko, **`Enpresa`** Antolakuntza Unitate (UA) nagusiaren barruan 4 azpi-UA sortu dira:

```text
liza.local
└── Enpresa
    ├── UA_IT            → inigo, unai
    ├── UA_Garapena      → asier, dani
    ├── UA_Ekipoak       → BEZEROA (domeinuko bezero-ekipoak)
    └── UA_Taldeak       → AGDLP taldeak (GG_* eta DL_*)
```

**Egituraren justifikazioa:**
- Departamentuka banatutako UAk (`UA_IT`, `UA_Garapena`) talde bakoitzari GPO espezifikoak aplikatzea ahalbidetzen du.
- Bezero-ekipoak `UA_Ekipoak` barruan egoteak ekipo-mailako direktibak (adib. `GPO_WSUS`) ordenagailu egokiei soilik aplikatzea ziurtatzen du.
- Taldeetan **AGDLP** eredua aplikatu da: **A**ccounts (erabiltzaileak) → **G**lobal Groups (`GG_*`) → **D**omain **L**ocal Groups (`DL_*`) → **P**ermissions (NTFS baimenak).

![ADUC egitura: UAk, erabiltzaileak eta AGDLP taldeak](Argazkiak%20Sistemak/07_aduc_egitura.png)

---

## 5. Zerbitzariaren urrutiko kudeaketa (I.E. 4)

Zerbitzaria urrutitik modu seguruan administratzeko, **Escritorio remoto (RDP)** gaitu da **Autenticación a nivel de red (NLA)** aukera aktibatuta (kredentzialak saioa ireki aurretik egiaztatzeko).

Ondoren, `W11 Bezeroa` ekipotik `mstsc` bidez `192.168.2.3` zerbitzarira konektatu da `liza\Administrador` kontuarekin eta zerbitzariaren kudeaketa-tresnak (ADUC / Zerbitzari-kudeatzailea) urrunetik erabiltzen direla egiaztatu da.

![RDP NLA konfigurazioa](Argazkiak%20Sistemak/08_rdp_konfigurazioa.png)

![Urrutiko kudeaketa proba bezero ekipotik](Argazkiak%20Sistemak/09_rdp_proba.png)

---

## 6. Karpeta zentralizatuak eta baimenak (I.E. 5)

### 6.1. Baimenen taula (AGDLP eta gutxieneko pribilegioa)
Karpeta zentralizatu guztiak **RAID 5 bolumenean** (`E:\Partekatuak\`) sortu dira. Partekatze-baimenetan `Todos` kendu eta `Usuarios autentificados` taldeari kontrol osoa eman zaio, sarbide-kontrol zorrotza **NTFS baimenen** bidez aplikatzeko (herentzia desgaituta eta `Usuarios` talde generikoa kenduta). Langileei **Modificar** baimena soilik eman zaie (*Control total* gabe), **gutxieneko pribilegioa** betetzeko:

| Karpeta | Sare-bidea (UNC) | Dominio Lokaleko Taldea (`DL`) | Talde Globala (`GG`) | Erabiltzaileak | NTFS Baimena |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `IT` | `\\ARTABURU\IT` | `DL_IT_RW` | `GG_IT` | `inigo`, `unai` | **Modificar** |
| `Garapena` | `\\ARTABURU\Garapena` | `DL_Garapena_RW` | `GG_Garapena` | `asier`, `dani` | **Modificar** |
| `Komuna` | `\\ARTABURU\Komuna` | `DL_Komuna_RW` | `GG_Langileak` | `inigo`, `unai`, `asier`, `dani` | **Modificar** |

![NTFS baimenak taldeka](Argazkiak%20Sistemak/10_ntfs_baimenak.png)

### 6.2. Baimendutako eta ukatutako sarbide-probak
Bezero-ekipotik bi departamentuetako erabiltzaileekin (`inigo` eta `asier`) saioa hasi da eta egiaztatu da:
- **`inigo` (`GG_IT`):** `IT` eta `Komuna` karpetetan `.txt` fitxategiak sor ditzake (**baimendua**), baina `\\ARTABURU\Garapena` irekitzean **sarbidea ukatu** egiten zaio.
- **`asier` (`GG_Garapena`):** `Garapena` eta `Komuna` karpetetan `.txt` fitxategiak sor ditzake (**baimendua**), baina `\\ARTABURU\IT` irekitzean **sarbidea ukatu** egiten zaio.

![Baimendutako eta ukatutako sarbide-probak](Argazkiak%20Sistemak/11_sarbide_probak.png)

---

## 7. Karpetak idazmahaian automatikoki eta GPO direktibak (I.E. 5)

**Administración de directivas de grupo** (`gpmc.msc`) bidez honako GPOak sortu eta lotu dira:

1. **`GPO_Karpetak_Idazmahaia`** *(lotuta `Enpresa` UAn)*:
   - *Configuración de usuario → Preferencias → Configuración de Windows → Accesos directos* atalean 3 lasterbide sortu dira (`Karpeta Komuna`, `Karpeta IT`, `Karpeta Garapena`) erabiltzaileen **Idazmahaian** (*Escritorio*) automatikoki agertzeko.
   - `Karpeta IT` eta `Karpeta Garapena` lasterbideetan **Destinatarios de nivel de elemento** (*Item-level targeting*) aplikatu da `GG_IT` eta `GG_Garapena` taldeetara, langile bakoitzak bere departamentuko karpeta eta `Komuna` soilik ikus ditzan.
2. **`GPO_Segurtasuna`** *(lotuta `UA_Garapena` UAn)*:
   - Komando-lerroa (**CMD**) erabiltzea blokeatu da (`Impedir el acceso al símbolo del sistema`), IT taldeko administratzaileei eragin gabe.
3. **`GPO_Ingurunea`** *(lotuta `Enpresa` UAn)*:
   - Idazmahaiko horma-papera aldatzea eragotzi da (`Impedir cambiar el fondo de escritorio`) ingurune korporatibo homogeneoa mantentzeko.

![GPO_Karpetak_Idazmahaia konfigurazioa](Argazkiak%20Sistemak/12_gpo_karpetak.png)

### 7.1. Egiaztapena bezeroetan (`gpresult`)
`W11 Bezeroa` ekipoan `inigo` eta `asier` erabiltzaileekin saioa hasi da: idazmahaian dagozkien karpetak automatikoki agertzen dira eta `gpresult /r` bidez GPOak behar bezala aplikatu direla egiaztatu da.

![Idazmahaiak karpetekin eta gpresult egiaztapena](Argazkiak%20Sistemak/13_gpo_gpresult.png)

---

## 8. Baliabideen monitorizazioa eta alertak (I.E. 6)

### 8.1. Monitorizazioa eta muga-alerta (`PerfMon`)
**Monitor de rendimiento** (`perfmon`) erabiliz zerbitzariaren 4 baliabide nagusiak monitorizatu dira:
- **CPU:** `Procesador → % de tiempo de procesador (_Total)`
- **RAM:** `Memoria → % de bytes confirmados en uso`
- **Diskoa:** `Disco físico → % de tiempo de disco (_Total)`
- **Sarea:** `Interfaz de red → Bytes totales/s`

Gainera, **Definido por el usuario** atalean **`Alerta_CPU`** izeneko datu-biltzaile multzoa sortu da: CPU erabilerak **% 60** gainditzen duenean (*Por encima de 60*), **Aplikazioen gertaera-erregistroan** (*Visor de eventos*) alerta bat erregistratzeko konfiguratuta.

![PerfMon monitorizazioa eta Alerta_CPU](Argazkiak%20Sistemak/14_perfmon_alerta.png)

### 8.2. Estres-proba eta alertaren egiaztapena
Alerta benetan saltatzen duela frogatzeko, PowerShell bidez CPU estres-proba bat exekutatu da ~20 segundoz (`Start-Job` begizta paraleloekin CPUa % 100era igoz) eta ondoren **Visor de eventos** (`eventvwr.msc`) kontsolan muga gainditu izanaren **alerta-gertaera** erregistratu dela egiaztatu da.

![Alerta saltatu izanaren ebidentzia Visor de eventos-en](Argazkiak%20Sistemak/15_alerta_ebidentzia.png)

---

## 9. WSUS zerbitzua — Eguneratze zentralizatuak (I.E. 8)

### 9.1. Instalazioa, taldeak, GPOa eta onarpen-arauak
- **Windows Server Update Services (WSUS)** rola instalatu da (`C:\WSUS` edukia gordetzeko eta WID datu-basearekin), produktu gisa **`Windows 11`** soilik hautatuz.
- **Taldeak:** *Opciones → Equipos* atalean **"Usar directiva de grupo o configuración del Registro de los equipos"** gaitu da, eta **`Bezeroak_W11`** ekipo-taldea sortu da.
- **GPO (`GPO_WSUS`):** `Enpresa → UA_Ekipoak` UAn lotu da, bezeroak **`http://192.168.2.3:8530`** zerbitzarira eta **`Bezeroak_W11`** taldera bideratuz, eguneratze automatikoen 3. aukerarekin.
- **Eguneratzeen onarpena:** *Opciones → Aprobaciones automáticas* atalean araua konfiguratu da `Bezeroak_W11` taldearentzat (*Actualizaciones de seguridad*).

![WSUS kontsola, Bezeroak_W11 taldea eta onarpena](Argazkiak%20Sistemak/16_wsus_kontsola.png)

![GPO_WSUS eta bezeroaren egiaztapena Windows Update-n](Argazkiak%20Sistemak/17_wsus_bezeroa.png)

> **Konpondutako gorabeherak (WSUS eta IIS):**
> 1. Hasierako sinkronizazioan WSUS kontsolak `Error: error de conexión` eta `System.Net.WebException` (timeout) eman zituen, IIS-eko **`WsusPool`** aplikazio-multzoa memoria-mugagatik gelditzen zelako. **Administrador de IIS → `WsusPool` → Configuración avanzada** atalean **Límite de memoria privada (KB) = `0`**, **Longitud de la cola = `2000`** eta **Ping habilitado = `False`** ezarrita konpondu zen.
> 2. *Actualizaciones de definiciones* (Defender) markatuta egoteak sinkronizazioa asko moteltzen zuenez, klasifikazio hori kendu eta `Windows 11` + `Actualizaciones de seguridad` soilik utzi ziren.
> 3. Sinkronizazio bat erdibidean gelditzean WSUS-eko datu-base lokala blokeatu zenean, zerbitzuak ordena honetan berrabiaraziz askatu zen: `net stop wsusservice` → `iisreset` → `net start wsusservice`.

---

## 10. WDS zerbitzua — Sistema eragilearen instalazioa sare bidez (I.E. 8)

> *(Atal hau etxean WDS konfiguratu eta PXE instalazioa egiaztatutakoan kapturarekin osatzeko)*

### 10.1. WDS konfigurazioa eta irudiak
- **Servicios de implementación de Windows (WDS)** rola instalatuta (`E:\RemoteInstall` karpetan, Active Directory-rekin integratuta eta Proxy DHCP aukerekin).
- **Abio-irudia (`boot.wim`)** eta **instalazio-irudia (`install.wim`)** kargatuta.

![WDS abio eta instalazio irudiak](Argazkiak%20Sistemak/18_wds_irudiak.png)

### 10.2. Sare bidezko (PXE) instalazio-proba
- Sistema eragilerik gabeko makina birtual berri bat saretik (**PXE**) abiarazi da, DHCP bidez IPa jaso eta `ARTABURU` (`192.168.2.3`) zerbitzaritik Windows sistema eragilea sare bidez instalatu dela egiaztatu da.

![PXE abioa eta SO instalazioa sare bidez](Argazkiak%20Sistemak/19_wds_pxe_instalazioa.png)
