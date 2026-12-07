let jmeno = prompt("Jak se jmenujes?");
let prijmeni = prompt("Jaké je tvoje příjmení?");
let vek = prompt("Kolik je ti let?");
console.log("Ahoj " + jmeno + " " + prijmeni + ", je ti " + vek + " let.");

let cislo1 = (document.getElementById("a").value);
let cislo2 = (document.getElementById("b").value);
let operace = prompt("+,-,*,/");

let vysledek;
if (operace == "+") vysledek = cislo1 + cislo2;
if (operace == "-") vysledek = cislo1 - cislo2;
if (operace == "*") vysledek = cislo1 * cislo2;
if (operace == "/") vysledek = cislo1 / cislo2;

document.getElementById("vysledek").value = vysledek;