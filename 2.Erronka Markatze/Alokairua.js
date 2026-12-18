/* "Variable" motak */
var mota = prompt("Zer alokatu nahi duzu? Idatzi 'filma' edo 'telesaila':");
var x = parseInt(prompt("Zenbat hilabetez alokatu nahi duzu? (Sartu zenbaki oso bat):"));
var y = 0;

/* Ekuazioak eta alertak */
if (Number.isInteger(x) == true && mota == "filma") {
  y = x + 2;
  alert("Filmaren alokairuaren kostua: " + y + "€");
}

if (Number.isInteger(x) == true && mota == "telesaila") {
  y = (x * x) + x + 2;
  alert("Telesailaren alokairuaren kostua: " + y + "€");
}

if (Number.isInteger(x) == false || mota != "filma" && mota != "telesaila") {
  alert("Errorea: Sartutako hilabete kopurua ez da zenbaki oso bat edo mota ez da zuzena.");
  document.write("<p class='alertaErrorea'>Errorea gertatu da. Mesedez, saiatu berriro.</p>");
}

/* Alokairuaren kostua eta berriz kalkulatzeko botoia */
document.write("<p class='h3'>Alokairuaren kostua: " + y + "€</p>");
document.write("<button onclick='location.reload()'>Berriz kalkulatu</button>");