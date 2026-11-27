const prompt = require('prompt-sync')();

// 1.
const NOM_EMPRESA = "NetLlevant";

const ANY_ACTUAL = 2026;

// todo correcto

// 2.
let nomEquip = "";
let memoriaRAM = ""; // en GB
let capacitatDisc = ""; // en GB
let anyDeCompra = "";
let garantia = ""; // este valor es booleano
let direccioIP = "";

// es correcto, pero en la correción las variables las declara sin comillas

// 3.
nomEquip = prompt("Introduce el nombre del equipo: ");

console.log();

memoriaRAM = prompt("Introduce la memoria RAM en GB: ");
memoriaRAM = Number(memoriaRAM);

console.log();

capacitatDisc = prompt("Introduce la capacidad del disco en GB: ");
capacitatDisc = Number(capacitatDisc);

console.log();

anyDeCompra = prompt("Introduce el año de la compra: ");
anyDeCompra = Number(anyDeCompra);

console.log();

let tieneGarantia = "";
garantia = prompt("Está en garantía? (si/no): ");
if (garantia === "si") {
    tieneGarantia = true;
} else if (garantia === "no") {
    tieneGarantia = false;
}

// 4.

let antiguedad = "";
antiguedad = (ANY_ACTUAL - anyDeCompra);

let ramMB = "";
ramMB = (memoriaRAM * 1024);

let discoTB = "";
discoTB = (capacitatDisc / 1024)

// 5.

console.log("==== NetLlevant | Inventari ===");
console.log(`Equipo: ${nomEquip}`);
console.log(`RAM: ${memoriaRAM} GB (${ramMB} MB)`);
console.log(`Disco: ${capacitatDisc} GB (${discoTB} TB)`);
console.log(`Antigüedad: ${antiguedad} años`);
console.log(`En garantía: ${tieneGarantia}`);
console.log();
console.log("=== TIPOS DE DATOS ===");
console.log(`nomEquip: ${typeof(nomEquip)}`);
console.log(`ramGB: ${typeof(memoriaRAM)}`);
console.log(`capacitatDisc: ${typeof(capacitatDisc)}`);
console.log(`anyDeCompra: ${typeof(anyDeCompra)}`);
console.log(`garantia: ${typeof(tieneGarantia)}`);
console.log(`direccioIP: ${typeof(direccioIP)}`); /* La dirección IP tiene el tipo string porque el espacio entre comillas que dejamos
es un valor que el motor de JavaScript considera como un string */

// Este ejercicio es correcto, sin embargo me he tardado mucho tiempo en este ejercicio