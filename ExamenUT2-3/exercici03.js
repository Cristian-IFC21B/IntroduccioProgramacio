const prompt = require('prompt-sync')();


// 1.

let velocitatContractada = prompt("Introduce la velocidad contratada en Mbps: ");
velocitatContractada = Number(velocitatContractada);

let velocitatMesurada = prompt("Introduce la velocidad medida en el test en Mbps: ");
velocitatMesurada = Number(velocitatMesurada);

let pingMS = prompt("Introduce el retraso del ping en MS: ");
pingMS = Number(pingMS);

let perdidaPaquetes = prompt("Introduce el número de la pérdida de paquetes: "); // esto será en un porcentaje
perdidaPaquetes = Number(perdidaPaquetes);

// 2. Validación

if (velocitatContractada <= 0 || velocitatMesurada <= 0 || pingMS <= 0 || perdidaPaquetes <= 0) {
    console.log("Datos no válidos");
} else {
    let estat = "";

    // 3. Porcentaje
    let porcentajePerdida = "";
    porcentajePerdida = (velocitatMesurada / perdidaPaquetes);

    // 4. Estado conexión

    if (porcentajePerdida >= 90 && pingMS < 30 && perdidaPaquetes === 0) {
        estado = "ÒPTIMA";
    } else if (porcentajePerdida >= 70 && pingMS < 100 && perdidaPaquetes <= 2) {
        estado = "ACCEPTABLE";
    } else if (pingMS > 200  || perdidaPaquetes > 10) {
        estado = "CRÍTICA";
    } else {
        estado = "DEFICIENTE";
    }
}

// No pude terminar el resto