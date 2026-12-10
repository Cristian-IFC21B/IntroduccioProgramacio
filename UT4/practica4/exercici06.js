const prompt = require('prompt-sync')();

let edad = 0;

do {
    edad = prompt("Introduce tu edad: ");
    if (edad < 16 || edad > 100) {
        console.log("Edad incorrecta, vuelve a intentarlo");
    } else {
        console.log("Edad registrada correctamente!");
    }
} while (edad < 16 || edad > 100);