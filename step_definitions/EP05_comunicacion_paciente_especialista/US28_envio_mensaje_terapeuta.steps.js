const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};
let sistema = {};
let terapeuta = {};

Given('el paciente abre {string}', function (pantalla) {
  // El paciente entra a la sección de chat/mensajería de la app
  paciente.pantallaActual = pantalla;
  sistema.mensajeGuardado = false;
  terapeuta.notificacionRecibida = false;
});

When('escribe un texto y pulsa {string}', function (boton) {
  // El paciente redacta y envía su mensaje
  paciente.mensajeTexto = 'Hola doctor, hoy puse en práctica la técnica de respiración.';

  // El sistema procesa el envío
  sistema.mensajeGuardado = true;
  terapeuta.notificacionRecibida = true;
});

Then('el mensaje se guarda', function () {
  if (!sistema.mensajeGuardado) {
    throw new Error('El mensaje no pudo guardarse en el historial de la conversación.');
  }
});

Then('el terapeuta recibe una notificación en su panel', function () {
  if (!terapeuta.notificacionRecibida) {
    throw new Error('El sistema no notificó al terapeuta sobre el nuevo mensaje.');
  }
});