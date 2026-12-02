const prompt = require('prompt-sync')();

let num = prompt("Introduce un número entero positivo: ")

for (let i = 0; i <= num; i++) {
    console.log(i);
}

console.log("La clase comienza ahora");