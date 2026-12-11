const prompt = require('prompt-sync')();

while (true) {
    let contraseña = prompt("Introduce la contraseña para iniciar sesión: ");
    if (contraseña === "SMX2026") {
        console.log("Acceso autorizado");
        break;
    } else {
        console.log("Contraseña incorrecta");
    }
}

