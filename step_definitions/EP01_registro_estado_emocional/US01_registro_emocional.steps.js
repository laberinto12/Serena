const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};

Given('el paciente inició sesión', function () {
  paciente = { sesionActiva: true, registroHoy: false };
});

Given('no ha registrado su emoción hoy', function () {
  paciente.registroHoy = false;
});

When('abre la app y selecciona su emoción dentro de una escala', function () {
  paciente.emocionSeleccionada = 'feliz';
  paciente.fechaRegistro = new Date().toISOString();
  paciente.registroHoy = true;
});

Then('el sistema guarda el registro con fecha y hora', function () {
  if (!paciente.fechaRegistro) throw new Error('No se guardó la fecha del registro');
});

Then('muestra el registro en el historial', function () {
  if (!paciente.registroHoy) throw new Error('El registro no aparece en el historial');
});

// US01 - Ya registró hoy
Given('el paciente ya completó el registro del día', function () {
  paciente = { sesionActiva: true, registroHoy: true };
});

When('vuelve a abrir la app', function () {
  // Simula reabrir la app
});

Then('no aparece la pregunta diaria', function () {
  if (!paciente.registroHoy) throw new Error('Se mostró la pregunta diaria cuando no debería');
});

Then('ve directamente su registro guardado', function () {
  if (!paciente.registroHoy) throw new Error('No se ve el registro guardado');
});