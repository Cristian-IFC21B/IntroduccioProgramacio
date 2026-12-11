const prompt = require('prompt-sync')();

const CONTRASENA_CORRECTA = 'LLEVANT';
const MAX_INTENTOS = 5;

let intentoActual = 1;
let accesoConcedido = false;

while (intentoActual <= MAX_INTENTOS) {
  console.log(`Intento ${intentoActual} de ${MAX_INTENTOS}`);
  const contrasena = prompt('Introduce la contraseña: ');

  if (contrasena === CONTRASENA_CORRECTA) {
    console.log('¡Acceso autorizado!');
    accesoConcedido = true;
    break;
  } else {
    console.log('Contraseña incorrecta.');
  }

  intentoActual++;
}

if (!accesoConcedido) {
  console.log('¡Acceso bloqueado!');
}