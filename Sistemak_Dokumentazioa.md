# Sistema Eragileen Ezartzea (SEE) — Erronka 2

Dokumentu honetan **UniFlix** enpresaren domeinu-zerbitzariaren (**Windows Server 2025 — `ARTABURU`**, IP `192.168.2.3/25`, domeinua `liza.local`) konfigurazio osoa, probak, ebidentziak eta prozesuan zehar konpondutako gorabeherak dokumentatzen dira.

---

## 1. Zerbitzari birtualizatua eta RAID 5 sistema (I.E. 3)

### 1.1. Birtualizazioa eta RAID 5 sorrera
Zerbitzaria **VMware Workstation** bidez birtualizatu da (**Windows Server 2025**, `ARTABURU` izenarekin eta `192.168.2.3/25` IP finkoarekin, atebidea `192.168.2.126`).

Datuen hutsegite-tolerantzia bermatzeko, **3 disko birtual berdin** gehitu zaizkio makina birtualari eta **Diskoen kudeatzailea** (*Administración de discos*) erabiliz **RAID 5** bolumena (`E: — RAID 5`) sortu da NTFS fitxategi-sistemarekin.

![RAID 5 sortuta eta egoera osasuntsuan](Argazkiak%20Sistemak/1%20Raid%205.png)

### 1.2. Disko baten hutsegite-proba eta konponketa
RAID 5 sistemak disko baten galera jasaten duela egiaztatzeko, prozedura hau burutu da:
1. `E:` bolumenean proba-karpeta/fitxategia sortu da diskoa kendu aurretik.

![Diskoa kendu aurreko egoera](Argazkiak%20Sistemak/2%20Diskoa%20borratu%20aurretik.png)

2. Makina birtuala itzali eta VMware-ren ezarpenetatik RAID 5 osatzen duten 3 diskoetako **bat kendu** da, disko fisiko baten matxura simulatuz. Zerbitzaria berriz piztean, Diskoen kudeatzailean bolumena **Redundancia con errores** egoeran agertu da, baina `E:` bolumeneko karpeta eta datuak osorik mantendu dira.

![Diskoan errorea baina datuak osorik](Argazkiak%20Sistemak/3%20Diskoan%20errorea%2C%20karpeta%20ezabatu%20gabe.png)

3. Ondoren, tamaina bereko **disko berri bat** gehitu da VMware-n, linean jarri eta hasieratu da, eta bolumenaren gainean **Reparar volumen…** erabiliz RAID 5-a berriro sinkronizatu da egoera **Correcto (Healthy)** berreskuratu arte.

![Disko berria gehitu eta RAID 5 konponduta](Argazkiak%20Sistemak/4%20Disko%20berria%20gehitu%20eta%20reparar%20eman%20raid%205-eko%20diskoan.png)

---

## 2. Babeskopien plana, automatizazioa eta berreskuratzea (I.E. 3)

### 2.1. Babeskopia automatizatuaren konfigurazioa
**Copias de seguridad de Windows Server** (*Windows Server Backup*) ezaugarria instalatu da. Informazioa leku seguru eta bereizi batean gordetzeko, **20 GB-ko disko dedikatu gehigarri bat** (`Disco 4`) gehitu da VMware-n, sistema-diskotik (`C:`) eta RAID 5-etik (`E:`) bereizita.

- **Babestutako edukia:** `E:\Partekatuak` (enpresaren karpeta zentralizatu guztiak).
- **Automatizazioa:** egunero programatuta (*Programar copia de seguridad*), kopia automatikoki egiteko.
- **Segurtasun-oharra:** babeskopietarako disko dedikatu gisa konfiguratzean, Windows Server-ek diskoa `Artabur <data> DISK_01` izenarekin formateatzen du eta **unitate-letra kentzen dio nahita**, Fitxategi Esploratzailetik ez agertzeko eta nahigabeko ezabaketen edo ransomware-aren aurrean babesteko.

![Babeskopia programatuta](Argazkiak%20Sistemak/12%20segurtasun%20kopia.png)

![Babeskopia behar bezala eginda](Argazkiak%20Sistemak/12.1%20segurtasun%20kopia%20eginda.png)

### 2.2. Berreskuratze-proba
Planak benetan funtzionatzen duela egiaztatzeko, proba-fitxategia ezabatu da (baita zakarrontzitik ere) eta ondoren **Recuperar…** morroiaren bidez babeskopiatik jatorrizko kokapenean berreskuratu da:

![Proba-fitxategia ezabatzen](Argazkiak%20Sistemak/12.2%20artxiboa%20ezabatu.png)

![Zakarrontzitik ere ezabatuta](Argazkiak%20Sistemak/12.3%20papeleratik%20ere%20ezabatu.png)

![Babeskopiatik fitxategia berreskuratzen](Argazkiak%20Sistemak/12.4%20babeskopiatik%2C%20artxiboa%20errekuperatu.png)

![Fitxategia osorik berreskuratuta](Argazkiak%20Sistemak/12.5%20artxiboa%20errekuperatuta.png)

---

## 3. Enpresaren domeinua, DNS eta bezeroen integrazioa (I.E. 4)

### 3.1. AD DS, DNS eta bezeroen batasuna
**Active Directory Domain Services (AD DS)** eta **DNS** rolak konfiguratuta daude **`liza.local`** domeinuarekin (`ARTABURU` zerbitzaria, `192.168.2.3`). Bezero-ekipoa (`BEZEROA`, `192.168.2.4`) domeinura batu da eta domeinuko erabiltzaileekin saioa hasteko gaitasuna egiaztatu da.

![DNS kontsola liza.local eremuarekin](Argazkiak%20Sistemak/5%20DNS.png)

![Bezero-ekipoa domeinuan](Argazkiak%20Sistemak/7.1%20bezeroa.png)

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

![Enpresa UA eta azpi-UAk](Argazkiak%20Sistemak/7%20Enpresa%20UO%20eta%20taldeak.png)

![Erabiltzaileak UA_IT-n](Argazkiak%20Sistemak/7.2%20erabiltzaileak%20eta%20taldeak.png)

![Erabiltzaileak UA_Garapena-n](Argazkiak%20Sistemak/7.3%20erabiltzaileak%20eta%20taldeak.png)

![Taldeak UA_Taldeak-en](Argazkiak%20Sistemak/7.4%20taldeak.png)

![AGDLP kidetasuna — Miembro de](Argazkiak%20Sistemak/7.5%20taldeak%20mimebro%20de.png)

![AGDLP kidetasuna — Miembros](Argazkiak%20Sistemak/7.6%20taldeak%20mimebros.png)

---

## 5. Zerbitzariaren urrutiko kudeaketa (I.E. 4)

Zerbitzaria urrutitik modu seguruan administratzeko, **Escritorio remoto (RDP)** gaitu da **Autenticación a nivel de red (NLA)** aukera aktibatuta (kredentzialak saioa ireki aurretik egiaztatzeko).

Ondoren, `W11 Bezeroa` ekipotik `mstsc` bidez `192.168.2.3` zerbitzarira konektatu da `liza\Administrador` kontuarekin eta zerbitzariaren kudeaketa-tresnak urrunetik erabiltzen direla egiaztatu da.

![RDP NLA konfigurazioa zerbitzarian](Argazkiak%20Sistemak/10%20Escritorio%20remoto.png)

![Urrutiko kudeaketa proba bezero ekipotik](Argazkiak%20Sistemak/10.1%20Bezerotik%20escritorio%20remoto.png)

---

## 6. Karpeta zentralizatuak eta baimenak (I.E. 5)

### 6.1. Baimenen taula (AGDLP eta gutxieneko pribilegioa)
Karpeta zentralizatu guztiak **RAID 5 bolumenean** (`E:\Partekatuak\`) sortu dira. Partekatze-baimenetan `Todos` kendu eta `Usuarios autentificados` taldeari kontrol osoa eman zaio, sarbide-kontrol zorrotza **NTFS baimenen** bidez aplikatzeko (herentzia desgaituta eta `Usuarios` talde generikoa kenduta). Langileei **Modificar** baimena soilik eman zaie (*Control total* gabe), **gutxieneko pribilegioa** betetzeko:

| Karpeta | Sare-bidea (UNC) | Dominio Lokaleko Taldea (`DL`) | Talde Globala (`GG`) | Erabiltzaileak | NTFS Baimena |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `IT` | `\\ARTABURU\IT` | `DL_IT_RW` | `GG_IT` | `inigo`, `unai` | **Modificar** |
| `Garapena` | `\\ARTABURU\Garapena` | `DL_Garapena_RW` | `GG_Garapena` | `asier`, `dani` | **Modificar** |
| `Komuna` | `\\ARTABURU\Komuna` | `DL_Komuna_RW` | `GG_Langileak` | `inigo`, `unai`, `asier`, `dani` | **Modificar** |

![Karpeta partekatuak RAID 5 bolumenean](Argazkiak%20Sistemak/6%20karpeta%20partekatuak.png)

![Partekatze-baimenak 1](Argazkiak%20Sistemak/6.1%20baimenak.png)

![Partekatze-baimenak 2](Argazkiak%20Sistemak/6.2%20baimenak.png)

![NTFS segurtasun-baimenak 1](Argazkiak%20Sistemak/8%20Segurtasun%20baimenak.png)

![NTFS segurtasun-baimenak 2](Argazkiak%20Sistemak/8.1%20Segurtasun%20baimenak.png)

![NTFS segurtasun-baimenak 3](Argazkiak%20Sistemak/8.2%20Segurtasun%20baimenak.png)

### 6.2. Baimendutako eta ukatutako sarbide-probak
Bezero-ekipotik bi departamentuetako erabiltzaileekin (`inigo` eta `asier`) saioa hasi da eta egiaztatu da:
- **`inigo` (`GG_IT`):** `IT` eta `Komuna` karpetetan `.txt` fitxategiak sor ditzake (**baimendua**), baina `\\ARTABURU\Garapena` irekitzean **sarbidea ukatu** egiten zaio.
- **`asier` (`GG_Garapena`):** `Garapena` eta `Komuna` karpetetan `.txt` fitxategiak sor ditzake (**baimendua**), baina `\\ARTABURU\IT` irekitzean **sarbidea ukatu** egiten zaio.

![Segurtasun-baimenak behar bezala aplikatuta](Argazkiak%20Sistemak/9.1%20Segurtasun%20baimenak%20ongi%20aplikatuta.png)

![Baimenen proba IT erabiltzailearekin](Argazkiak%20Sistemak/9.2%20proba%20baimenak%20IT.png)

![Baimenen proba Garapena erabiltzailearekin](Argazkiak%20Sistemak/9.5%20proba%20baimenak%20GA.png)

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

### 7.1. Egiaztapena bezeroetan (`gpresult`)
`W11 Bezeroa` ekipoan `inigo` (IT) eta `asier` (Garapena) erabiltzaileekin saioa hasi da: idazmahaian dagozkien karpetak automatikoki agertzen dira eta `gpresult /r` bidez GPOak behar bezala aplikatu direla egiaztatu da.

![Bezeroan karpetak automatikoki — IT erabiltzailea](Argazkiak%20Sistemak/9%20Bezeroan%20karpetak%20IT.png)

![gpresult egiaztapena — IT erabiltzailea](Argazkiak%20Sistemak/9.3%20bezeroa%20IT%20gpresult.png)

![Bezeroan karpetak automatikoki — Garapena erabiltzailea](Argazkiak%20Sistemak/9.4%20Bezeroan%20karpetak%20GA.png)

![gpresult egiaztapena — Garapena erabiltzailea](Argazkiak%20Sistemak/9.6%20bezeroa%20GA%20gpresult.png)

---

## 8. Baliabideen monitorizazioa eta alertak (I.E. 6)

### 8.1. Monitorizazioa eta muga-alerta (`PerfMon`)
**Monitor de rendimiento** (`perfmon`) erabiliz zerbitzariaren 4 baliabide nagusiak monitorizatu dira:
- **CPU:** `Procesador → % de tiempo de procesador (_Total)`
- **RAM:** `Memoria → % de bytes confirmados en uso`
- **Diskoa:** `Disco físico → % de tiempo de disco (_Total)`
- **Sarea:** `Interfaz de red → Bytes totales/s`

Gainera, **Definido por el usuario** atalean **`Alerta_CPU`** izeneko datu-biltzaile multzoa sortu da: CPU erabilerak **% 60** gainditzen duenean (*Por encima de 60*), **Aplikazioen gertaera-erregistroan** (*Visor de eventos*) alerta bat erregistratzeko konfiguratuta.

![PerfMon baliabideen monitorizazioa](Argazkiak%20Sistemak/11%20Errekurtsoak%20monitorizatu.png)

![Muga-alertaren konfigurazioa](Argazkiak%20Sistemak/11.1%20Alertak.png)

### 8.2. Estres-proba eta alertaren egiaztapena
Alerta benetan saltatzen duela frogatzeko, PowerShell bidez CPU estres-proba bat exekutatu da ~20 segundoz (`Start-Job` begizta paraleloekin CPUa % 100era igoz) eta ondoren **Visor de eventos** (`eventvwr.msc`) kontsolan muga gainditu izanaren **alerta-gertaera** erregistratu dela egiaztatu da.

![Alerta saltatu izanaren ebidentzia Visor de eventos-en](Argazkiak%20Sistemak/11.2%20visor%20de%20eventos%20konprobazioa.png)

---

## 9. WSUS zerbitzua — Eguneratze zentralizatuak (I.E. 8)

### 9.1. Instalazioa, taldeak, GPOa eta onarpen-arauak
- **Windows Server Update Services (WSUS)** rola instalatu da (`C:\WSUS` edukia gordetzeko eta WID datu-basearekin), produktu gisa **`Windows 11`** soilik hautatuz.
- **Taldeak:** *Opciones → Equipos* atalean **"Usar directiva de grupo o configuración del Registro de los equipos"** gaitu da, eta **`Bezeroak_W11`** ekipo-taldea sortu da.
- **GPO (`GPO_WSUS`):** `Enpresa → UA_Ekipoak` UAn lotu da, bezeroak **`http://192.168.2.3:8530`** zerbitzarira eta **`Bezeroak_W11`** taldera bideratuz, eguneratze automatikoen 3. aukerarekin.
- **Eguneratzeen onarpena:** *Opciones → Aprobaciones automáticas* atalean onarpen-politika konfiguratu da `Bezeroak_W11` taldearentzat (*Actualizaciones de seguridad*).

![WSUS rola instalatuta](Argazkiak%20Sistemak/13%20WSUS%20instalatuta.png)

![GPO_WSUS zerbitzariaren kokapena](Argazkiak%20Sistemak/14%20WSUS%20GPO.png)

![GPO_WSUS bezero-aldeko destinatarioak](Argazkiak%20Sistemak/14.1%20destinatarios%20del%20lado%20cliente.png)

![GPO_WSUS eguneratze automatikoak](Argazkiak%20Sistemak/14.2%20actualizaciones%20automaticas.png)

![Update Services — Bezeroak_W11 taldea](Argazkiak%20Sistemak/14.3%20update%20services-en%20bezeroak.png)

![Bezeroa WSUS kontsolan egiaztatuta](Argazkiak%20Sistemak/14.4%20bezeroa%20egiaztatuta.png)

![Eguneratzeen onarpen-politika](Argazkiak%20Sistemak/14.5%20aprobazio%20politika.png)

![WSUS egiaztapena Windows 11 bezeroan](Argazkiak%20Sistemak/14.6%20egiaztapena%20bezeroan.png)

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

### 10.2. Sare bidezko (PXE) instalazio-proba
- Sistema eragilerik gabeko makina birtual berri bat saretik (**PXE**) abiarazi da, DHCP bidez IPa jaso eta `ARTABURU` (`192.168.2.3`) zerbitzaritik Windows sistema eragilea sare bidez instalatu dela egiaztatu da.
