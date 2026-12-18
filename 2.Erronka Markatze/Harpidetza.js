/* Planaren aukerak */
var plana = prompt("Aukeratu harpidetza plana: 1 - Basic (5.99€/hilabete), 2 - Pro (11.99€/hilabete), 3 - Premium (18.99€/hilabete) (Sartu 1, 2 edo 3):");
var hilabeteak = parseInt(prompt("Zenbat hilabetez nahi duzu harpidetza?"));
var guztira = 0;

/* Sartu 1, 2 edo 3 plan bat aukeratzeko. Ez badira zuzenak errorea eta alerta */
if (plana == "1") {
  guztira = 5.99 * hilabeteak;
  alert("Basic plana aukeratu duzu. Kostu totala: " + guztira + "€");
}

if (plana == "2") {
  guztira = 11.99 * hilabeteak;
  alert("Pro plana aukeratu duzu. Kostu totala: " + guztira + "€");
}

if (plana == "3") {
  guztira = 18.99 * hilabeteak;
  alert("Premium plana aukeratu duzu. Kostu totala: " + guztira + "€");
}

if (plana != "1" && plana != "2" && plana != "3") {
  alert("Errorea: Aukeratutako plana ez da zuzena.");
}
/* Harpidetzaren kostua eta berriz kalkulatzeko botoia */
document.write("<p class='h3'>Harpidetzaren kostua: " + guztira + "€</p>");
document.write("<button onclick='location.reload()'>Berriz kalkulatu</button>");

