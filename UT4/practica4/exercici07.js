const prompt = require('prompt-sync')();

let seleccion;
let salir;

do {
    console.log("==== NET LLEVANT ====");
    console.log("1. Consultar ordenadores");
    console.log("2. Consultar periféricos");
    console.log("3. Consultar servicios técnicos");
    console.log("0. Salir");

    seleccion = prompt("Elije una opción: ");
    if (seleccion == 1) {
        console.log(`Has seleccionado la opción: ${seleccion}`);
    } else if (seleccion == 2) {
        console.log(`Has seleccionado la opción: ${seleccion}`);
    } else if (seleccion == 3) {
        console.log(`Has seleccionado la opción: ${seleccion}`);
    } else if (seleccion == 0) {
        console.log("Gracias por visitar NETLLEVANT!");
        0 == salir;
    } else {
        console.log("Opción no válida");
    }
} while (seleccion >= 1 || seleccion <= 5);

