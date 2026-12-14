const prompt = require('prompt-sync')();

// Parte 1. Nombre de medidas

console.log("=== MONITOR DE CONEXIÓN - NETLLEVANT ===");

let medidas = prompt("Introduce las medidas que quieres hacer (3 - 10): ");
medidas = Number(medidas);
if (medidas < 3 || medidas > 10) {
    do {
        medidas = prompt("Debes de indicar un número entre el 3 y el 10: ");
    } while (medidas < 3 || medidas > 10);
}

// Parte 2. Lectura de las medidas

let paquetesPerdidos = 0;

for (let i = 0; i < medidas; i++) {
    let ping = prompt("Introduce el ping para cada medida: ");
    ping = Number(ping);
    if (ping < 0) {
        console.log("El ping no puede ser negativo");
        ping = false;
        while (ping == false) {
            ping = prompt("Vuelve a introducir el ping: ");
            console.log(`Ping número ${i + 1}`);
        }
    } else if (ping == 0) { // Parte 3. Paquetes perdidos
        console.log(`Medida ${i}: PERDIDA`);
        i--;
        paquetesPerdidos++;
        if (paquetesPerdidos == 3) {
            break;
        } else {
            continue;
        }


    } else {
        console.log(`Ping número ${i + 1}`);
    }
}

console.log(paquetesPerdidos);

