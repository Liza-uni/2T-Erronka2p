// PREZIOAK
var BasicP = 5.99;
var ProP = 11.99;
var PremiumP = 18.99;

// Erabiltzaileak eskuz sartzen ditu unitateak
var Basic = parseInt(prompt("Zenbat hilabete/Basic? (" + BasicP + " €/u)"));
var Pro = parseInt(prompt("Zenbat hilabete/Pro? (" + ProP + " €/u)"));
var Premium = parseInt(prompt("Zenbat hilabete/Premium? (" + PremiumP + " €/u)")); 

// Erroreak eta balioak egiaztatu, negatiboa badago edo ez bada zenbaki bat, errore mezua erakutsi. Bestela, errorea false moduan azalduko da.
var error = isNaN(Basic) || isNaN(Pro) || isNaN(Premium) || Basic < 0 || Pro < 0 || Premium < 0;
var vacio = Basic + Pro + Premium === 0;

// Alerta motak
if (error) {
    document.write("<div class='alerta errorea'>Zenbaki baliozkoak sartu behar dituzu (0 edo gehiago).</div>");
}

if (!error && vacio) {
    document.write("<div class='alerta errorea'>Aukeratu gutxienez elementu bat.</div>");
}

if (!error && !vacio) {
    var total = (Basic * BasicP) + (Pro * ProP) + (Premium * PremiumP);

    document.write("<div class='alerta ok'>Prezioa kalkulatu da!</div>");
    document.write("<p class='filmak'>Basic: " + Basic + " x " + BasicP + " €</p>");
    document.write("<p class='dokumentalak'>Pro: " + Pro + " x " + ProP + " €</p>");
    document.write("<p class='serieak'>Premium: " + Premium + " x " + PremiumP + " €</p>");
    document.write("<p class='guztira'>Guztira: <strong>" + total.toFixed(2) + " €/hilabetero</strong></p>");
}

document.write("<button onclick='location.reload()'>Berriz kalkulatu</button>");