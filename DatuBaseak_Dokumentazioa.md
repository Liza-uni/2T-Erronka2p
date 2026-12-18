# Datu-Baseak Kudeatzea (MySQL / MariaDB) — Erronka 2

> **Arduraduna:** Unai *(errubrikako IE3, IE4 eta IE5 atal guztien egitura — osatu SQL sententziak eta pantaila-kapturak `Argazkiak DatuBaseak/` karpetan).*

---

## 1. Datu-basearen diseinu fisikoa MySQL/MariaDB-n (IE3)

### 1.1. Taulak, erlazioak eta `CREATE` sententziak
*(Azaldu nola sortu diren taulak, `PK` eta `FK` gakoak, eta sartu erabilitako `CREATE TABLE` sententziak).*

### 1.2. Osotasun-arauak (*Osotasun arauak*)
- **Zer diren osotasun-arauak:** *(azalpen laburra)*
- **Ezarritako 6 osotasun-arauak (PK eta FK kontatu gabe):** *(zerrendatu 6 arauak — adib. `NOT NULL`, `UNIQUE`, `CHECK`, `DEFAULT`… — eta nola sortu diren)*

### 1.3. PK, FK eta integritate erreferentziala
- *(Gehitu datu-basearen argazki/diagrama irudia, gakoen zehaztasunak eta integritate erreferentzialaren azalpena).*

![Datu-basearen diagrama / egitura](Argazkiak%20DatuBaseak/01_datubasea_egitura.png)

---

## 2. Kontsultak eta urrutiko konexioa (IE4)

### 2.1. Eskatutako kontsultak (SQL + ebidentziak)
*(Sartu SQL sententziak — konplexutasun handiagokoak: hainbat taula, `JOIN`, `GROUP BY`… — eta exekuzioaren pantaila-kapturak).*

### 2.2. Urruneko konexioa MySQL Shell bidez
*(Azaldu pausoz pauso nola konfiguratu eta egin den urruneko konexioa **MySQL Shell** erabiliz beste ekipo batetik).*

![Urruneko konexioa MySQL Shell bidez](Argazkiak%20DatuBaseak/02_urruneko_konexioa.png)

---

## 3. Datuen aldaketa, transakzioak eta ezabaketa (IE5)

### 3.1. `INSERT`, `UPDATE` eta datu-bolumena
- *(Gutxienez 50 erabiltzaile, 50 eduki eta 50 ikustaldi erabiltzaileko).*
- **`INSERT` sententziaren azalpena** datu-baseko datu errealekin.
- **`UPDATE` eta integritate erreferentziala (`CASCADE`, `RESTRICT`…)** adibide batekin.
- **AA-ri (IA) sartutako PROMPT-a eta izandako arazoak.**

### 3.2. Transakzioak (2 transakzio taula ezberdinetan)
- **Zer den transakzio bat.**
- **1. transakzioa eta 2. transakzioa:** SQL kodea, azalpena eta exekuzio-ebidentziak.

### 3.3. `DELETE` taula "aita" batean
- **`DELETE` sententziaren azalpena** datu-baseko datu errealekin.
- **Integritate erreferentziala `DELETE`-rekin (`CASCADE`, `RESTRICT`…)** adibide batekin eta ezabaketaren ebidentziak.
