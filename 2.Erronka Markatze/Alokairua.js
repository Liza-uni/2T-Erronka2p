var mota = prompt("Zer alokatu nahi duzu? Idatzi 'filma' edo 'telesaila':");
var x = parseInt (prompt("Zenbat egunez alokatu nahi duzu? (Sartu zenbaki oso bat):"));
var y = 0;

if (Number.isInteger(x) == true && mota == "telesaila") {
  y = (x * x) + x + 2;
  alert("Telesailaren alokairuaren kostua: " + y + "€");
}

if (Number.isInteger(x) == true && mota == "filma") {
  y = x + 2;
  alert("Filmaren alokairuaren kostua: " + y + "€");
}

if (Number.isInteger(x) == false) {
  alert("Errorea: Sartutako egun kopurua ez da zenbaki oso bat.");
}

if (mota != "filma" && mota != "telesaila") {
  alert("Errorea: 'filma' edo 'telesaila' idatzi behar duzu.");
}

