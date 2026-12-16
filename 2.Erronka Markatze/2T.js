// PREZIOAK
var prezioFilmak = 3.50;
var prezioDokumentalak = 2.00;
var prezioSerieak = 4.50;

// Erabiltzaileak eskuz sartzen ditu unitateak
var filmak = parseInt(prompt("Zenbat film? (" + prezioFilmak + " €/u)"));
var dokumentalak = parseInt(prompt("Zenbat dokumental? (" + prezioDokumentalak + " €/u)"));
var serieak = parseInt(prompt("Zenbat serie? (" + prezioSerieak + " €/u)"));

// Erroreak eta balioak egiaztatu, negatiboa badago edo ez bada zenbaki bat, errore mezua erakutsi. Bestela, errorea false moduan azalduko da.
var error = isNaN(filmak) || isNaN(dokumentalak) || isNaN(serieak) || filmak < 0 || dokumentalak < 0 || serieak < 0;
var vacio = filmak + dokumentalak + serieak === 0;

// Alerta motak
if (error) {
    document.write("<div class='alerta errorea'>Zenbaki baliozkoak sartu behar dituzu (0 edo gehiago).</div>");
}

if (!error && vacio) {
    document.write("<div class='alerta errorea'>Aukeratu gutxienez elementu bat.</div>");
}

if (!error && !vacio) {
    var total = (filmak * prezioFilmak) + (dokumentalak * prezioDokumentalak) + (serieak * prezioSerieak);


    document.write("<div class='alerta ok'>Prezioa kalkulatu da!</div>");
    document.write("<p class='filmak'>Filmak: " + filmak + " x " + prezioFilmak + " €</p>");
    document.write("<p class='dokumentalak'>Dokumentalak: " + dokumentalak + " x " + prezioDokumentalak + " €</p>");
    document.write("<p class='serieak'>Serieak: " + serieak + " x " + prezioSerieak + " €</p>");
    document.write("<p class='guztira'>Guztira: <strong>" + total.toFixed(2) + " €/hilabetero</strong></p>");
}

document.write("<button onclick='location.reload()'>Berriz kalkulatu</button>");