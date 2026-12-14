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
let pingsValidos = 0;
let pingsTotales = 1;
let sumaPings = 0;
let pingMinimo;
let pingMaximo;

for (let i = 0; i < medidas; i++) {
    let ping = prompt("Introduce el ping para cada medida: ");
    ping = Number(ping);
    if (ping < 0) {
        console.log("El ping no puede ser negativo");
        i--;
        pingsTotales--;
    } else if (ping == 0) { // Parte 3. Paquetes perdidos
        console.log(`Ping de la medida ${pingsTotales} (ms, 0 = perdido): ${ping}`);
        console.log(`Medida ${pingsTotales}: PERDIDA`);
        i--;
        pingsTotales++;
        paquetesPerdidos++;
        if (paquetesPerdidos == 3) {
            break;
        } else {
            continue;
        }
    } else {
        console.log(`Ping de la medida ${pingsTotales} (ms, 0 = perdido): ${ping}`);
        pingsValidos++;
        pingsTotales++;
        sumaPings += ping;

        if (pingsValidos === 1 || ping < pingMinimo) {
            pingMinimo = ping;
        }
        if (pingsValidos === 1 || ping > pingMaximo) {
            pingMaximo = ping;
        }
    }

    // Parte 4. Estadísticas y gráfica (bucle anidado)
    let barra = "#";
    for (let j = 10; j < ping; j += 10) {
        barra += "#";
    }

    console.log(`Medida ${pingsTotales}: ${barra} ${ping} ms`);
}

// Parte 5. Resultados

console.log("--- RESULTADOS ---");

if (paquetesPerdidos == 3) {
    console.log("Prueba detenida: 3 paquetes perdidos seguidos.");
}

let paquetesEnviados = pingsValidos + paquetesPerdidos;
let porcentajePerdidos = paquetesEnviados > 0 ? (paquetesPerdidos / paquetesEnviados) * 100 : 0;

console.log(`Paquetes enviados: ${paquetesEnviados}`);
console.log(`Paquetes recibidos: ${pingsValidos}`);
console.log(`Paquetes perdidos: ${paquetesPerdidos} (${porcentajePerdidos}%)`);

let pingMedio = 0;
if (pingsValidos > 0) {
    pingMedio = sumaPings / pingsValidos;
    console.log(`Ping mínimo: ${pingMinimo} ms`);
    console.log(`Ping máximo: ${pingMaximo} ms`);
    console.log(`Ping medio: ${pingMedio} ms`);
}

let calidad = "";
if (pingsValidos === 0) {
    calidad = "SIN CONEXIÓN";
} else if (porcentajePerdidos > 20) {
    calidad = "INESTABLE";
} else if (pingMedio < 50) {
    calidad = "BUENA";
} else if (pingMedio <= 150) {
    calidad = "ACEPTABLE";
} else {
    calidad = "MALA";
}

console.log(`Calidad: ${calidad}`);