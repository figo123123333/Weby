let cislo1 = (document.getElementById("a").value);
let cislo2 = (document.getElementById("b").value);
let operace = prompt("+,-,*,/");

if (operace == "+") vysledek = cislo1 + cislo2;
if (operace == "-") vysledek = cislo1 - cislo2;
if (operace == "*") vysledek = cislo1 * cislo2;
if (operace == "/") vysledek = cislo1 / cislo2;

document.getElementById("vysledek");