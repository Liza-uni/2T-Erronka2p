var mota = prompt("Zer alokatu nahi duzu? Idatzi 'filma' edo 'telesaila':");
var x = parseInt(prompt("Zenbat hilabetez alokatu nahi duzu? (Sartu zenbaki oso bat):"));
var y = 0;
var errorea = false;
if (Number.isInteger(x) == true && mota == "filma") {
  y = x + 2;
  alert("Filmaren alokairuaren kostua: " + y + "€");
}

if (Number.isInteger(x) == true && mota == "telesaila") {
  y = (x * x) + x + 2;
  alert("Telesailaren alokairuaren kostua: " + y + "€");
}

if (Number.isInteger(x) == false) {
  alert("Errorea: Sartutako hilabete kopurua ez da zenbaki oso bat.");
  errorea = true;
}

if (mota != "filma" && mota != "telesaila") {
  alert("Errorea: 'filma' edo 'telesaila' idatzi behar duzu.");
  errorea = true;
}

if (errorea == true) {
  document.write("<p class='alertaErrorea'>Errorea gertatu da. Mesedez, saiatu berriro.</p>");
}
document.write("<p class='h3'>Alokairuaren kostua: " + y + "€</p>");
document.write("<button onclick='location.reload()'>Berriz kalkulatu</button>");