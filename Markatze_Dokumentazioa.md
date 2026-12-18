# UniFlix
 
Streaming plataforma baten simulazioa. Pelikulak, telesailak eta dokumentalak ikusteko orriak ditu, harpidetzen prezioak eta alokairuaren kalkulagailu bat.
 
**Taldekideak:** Dani, Iñigo, Asier eta Unai
 
## Teknologiak
 
- HTML (orrien egitura)
- CSS (itxura, `2T.css` fitxategi bakarrean)
- JavaScript (prompt eta alert bidezko kalkuluak)
 
## Fitxategiak
 
| Fitxategia | Zertarako |
|---|---|
| `2T.html` | Hasierako orria. Hiru harpidetza planak erakusten ditu |
| `Pelicula.html` | Pelikulen zerrenda (5) |
| `Serie.html` | Telesailen zerrenda (5) |
| `Documentales.html` | Dokumentalen zerrenda (5) |
| `Harpidetza.html` + `Harpidetza.js` | Harpidetzaren prezioa kalkulatzen du |
| `alokairua.html` + `Alokairua.js` | Alokairuaren prezioa kalkulatzen du |
| `CSS/2T.css` | Web guztiaren estiloak |
| `IMG/` | Logoa, pelikula, dokumentala eta telesaien argazkiak|
 
## Nola dabil
 
Hasierako orritik hiru kategoriara joan daiteke menuan (Pelikulak, Telesailak, Dokumentalak) eta Alokairuak orrira. Kategoria bakoitzean azalak daude, eta azal bakoitzak informazio gehiagoko lotura bat du (Wikipedia, FilmAffinity edo Netflix). Orri guztietan "Hasiera" botoia dago, eta kategorietan "Alokairua" botoia ere bai.
 
## Harpidetzak
 
| Plana | Prezioa | Kalitatea | Gailuak | Iragarkiak | Deskargak |
|---|---|---|---|---|---|
| Basic | 5,99 €/hilabete | 1080p | 1 | Bai | Ez |
| Pro | 11,99 €/hilabete | 1080p - 1440p | 4 | Ez | Bai |
| Premium | 18,99 €/hilabete | 4K HDR, Dolby Vision eta Atmos | 6 | Ez | Bai |
 
Premium planak zarata-ezeztatze aktiboa ere badu.
 
Harpidetza.js-k plana (1, 2 edo 3) eta hilabete kopurua galdetzen ditu, eta prezio totala erakusten du:
 
```
guztira = hilabeteko prezioa * hilabeteak
```
 
Plana ez bada 1, 2 edo 3, errore mezu bat ateratzen da.
 
## Alokairuaren kalkulua
 
Alokairua.js-k zer alokatu nahi den (filma edo telesaila) eta zenbat hilabetez galdetzen du. Formulak hauek dira (x = hilabeteak):
 
- **Filma:** x + 2
- **Telesaila:** x² + x + 2
 
Sarrera okerra bada (mota ezezaguna edo zenbaki osoa ez dena), errore mezua ateratzen da. "Berriz kalkulatu" botoiak orria birkargatzen du.
 
## Estiloa
 
Atzeko kolore beltza eta gune gorriak, Netflix-en antzera. Azalek ertz borobilduak eta itzal gorria dute, eta gainetik pasatzean pixka bat handitzen dira. Flexbox erabili dugu azalak eta planak kokatzeko.

## CSS
 
Estilo guztiak `2T.css` fitxategi bakarrean daude, eta orri guztiek berdina erabiltzen dute. Klaseen bidez estilatu dugu gehienbat (`.body`, `.h1`, `.kutxa`...).
 
Netflix-en itxura bilatu dugu: atzeko kolore beltza  eta gorria ( botoietan, izenburuetan eta hover-etan).
 
- **Menua:** `ul` bat da, flexbox-ekin zentratuta. Estekak zuriak dira, eta gainetik pasatzean gorri bihurtzen dira.

- **Azalak:** ertz borobilduak, ertz urdin argia eta itzal gorria. Hover-ean pixka bat handitzen dira (transform: scale).

- **Kokapena:** azalak flexbox-ekin jarri ditugu, `gap: 60px` eta `flex-wrap: wrap`; horrela pantaila estutzen denean hurrengo lerrora pasatzen dira.

- **Harpidetza planak:** hiru `table`, bakoitza esteka baten barruan, `30%` zabalerarekin lerro batean.

- **Kutxa eta botoiak:** `.kutxa` `#222` koloreko laukia da, eta botoiak gorriak dira.