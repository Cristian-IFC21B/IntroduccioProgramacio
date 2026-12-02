const prompt = require('prompt-sync')();

let positivos = 0;
let negativos = 0
let ceros = 0;

for (let i = 0; i < 10; i++) {
    let num = prompt("Introduce un número entero: ");
    if (num > 0) {
        positivos++
    } else if (num < 0) {
        negativos++
    } else {
        ceros++
    }
}

console.log(`Números positivos: ${positivos}`);
console.log(`Números negativos: ${negativos}`);
console.log(`Zeros: ${ceros}`); 