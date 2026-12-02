const prompt = require('prompt-sync')();

let num = prompt("Introduce un número enterno positivo: ");

for (let i = 0; i <= 10; i++) {
    console.log(num * i);
}