const prompt = require('prompt-sync')();

// 1.

let nomClient = prompt("Introduce el nombre del cliente: ");

let horesMaObra = prompt("Introduce las horas de mano de obra, se aceptan decimales: ");
horesMaObra = Number(horesMaObra);

let costPeces = prompt("Introduce el coste de las piezas en euros: ");
costPeces = Number(costPeces);

let contracteManteniment = prompt("Tiene el cliente contrato de mantenimiento? (si/no): ");
let tieneContrato = "";
if (contracteManteniment === "si") {
    tieneContrato = true;
} else if (contracteManteniment === "no") {
    tieneContrato = false;
}

let tipusServei = prompt("El servicio es urgente? (si/no): ");
let servicioUrgente = "";
if (tipusServei === "si") {
    servicioUrgente = true;
} else if (tipusServei === "no") {
    servicioUrgente = false;
}

// 2. Condiciones del taller

const PREU_MA_OBRA = 35; // euros por hora

const DESCONT_CLIENTS_CONTRACTE = 0.20; // 20% descuento

const PREU_SERVEIS_URGENTS = 15; // en euros

const IVA = 0.21 // 21% aplicado

// constantes están ok

// 3. Cálculos
let manoDeObra = "";
manoDeObra = (horesMaObra * PREU_MA_OBRA);

let descuentoContrato = "";
if (tieneContrato = true) {
    descuentoContrato = ((horesMaObra * PREU_MA_OBRA) * DESCONT_CLIENTS_CONTRACTE);
} else if (tieneContrato = false) {
    descuentoContrato = (horesMaObra * PREU_MA_OBRA);
}

let precioConIVA = "";
precioConIVA = (manoDeObra - descuentoContrato + costPeces + PREU_SERVEIS_URGENTS) * IVA;

let baseImposable = "";
baseImposable = (manoDeObra - descuentoContrato + costPeces + PREU_SERVEIS_URGENTS);

let precioTotal = "";
precioTotal = (manoDeObra - descuentoContrato + costPeces + PREU_SERVEIS_URGENTS + precioConIVA);

// 4. Presentación

console.log("=== PRESSUPOST ===");
console.log(`Client: ${nomClient}`);
console.log(`Mà d'obra (${horesMaObra}): ${manoDeObra} €`);
console.log(`Descompte contracte: -${descuentoContrato} €`);
console.log(`Peces: ${costPeces} €`);
console.log(`Recàrreg urgència: ${PREU_SERVEIS_URGENTS} €`);
console.log(`Base imposable: ${baseImposable} €`);
console.log(`IVA: ${precioConIVA} €`);
console.log(`TOTAL: ${precioTotal} €`);