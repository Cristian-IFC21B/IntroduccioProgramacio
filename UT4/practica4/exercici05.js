const prompt = require('prompt-sync')();

let nota = 0
let totalNotas = -1;
let sumaTotal = 1;
let media = 0;
let sumador = 0

while (nota > -1) {
    nota = prompt("Introduce una nota (-1 para finalizar): ")
    nota = Number(nota);
    totalNotas++;
    sumador = nota;
    sumaTotal += sumador;
    media = sumaTotal / totalNotas;
}

console.log(totalNotas);
console.log(sumaTotal);
console.log(media);