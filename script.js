let jmeno = prompt("Jak se jmenujes?");
let prijmeni = prompt("Jaké je tvoje příjmení?");
let vek = prompt("Kolik je ti let?");
console.log("Ahoj " + jmeno + " " + prijmeni + ", je ti " + vek + " let");

let cislo = prompt("Zadej číslo 1 nebo 2");
switch (Number(cislo)) {
    case 1:
        console.log("Zvolil jsi číslo 1");
        break;
    case 2:
        console.log("Zvolil jsi číslo 2");
        break;
    default:
        console.log("Uživatel zadal nezname číslo");
        break;
}
 