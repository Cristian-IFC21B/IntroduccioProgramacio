const prompt = require('prompt-sync')();

let num = prompt("Introduce un número entero positivo: ");
num = Number(num);

let suma = 0;
let acumulador = 1;


while (acumulador <= num) {
    suma += acumulador; // es lo mismo que decir suma + suma = acumulador
    acumulador++; // incrementa el contador para que el bucle pueda terminar
}

console.log(`La suma de los números del 1 al ${num} es: ${suma}`);