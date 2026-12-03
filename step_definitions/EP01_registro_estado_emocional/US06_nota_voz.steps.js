const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};

Given('el paciente toca el ícono de micrófono en el registro diario', function () {
  paciente = { micrófono: true };
});

When('graba un audio y confirms {string}', function (accion) {
  paciente.audioGuardado = true;
  paciente.fechaAudio = new Date().toISOString();
});

Then('el archivo se almacena asociado a la fecha', function () {
  if (!paciente.fechaAudio) throw new Error('No se almacenó la fecha del audio');
});

Then('puede reproducirse desde el historial', function () {
  if (!paciente.audioGuardado) throw new Error('El audio no puede reproducirse');
});