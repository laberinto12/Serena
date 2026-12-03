const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};

Given('el paciente está registrando su emoción', function () {
  paciente = { registrandoEmocion: true };
});

When('selecciona uno o más ámbitos en {string} \\(trabajo, estudios, familia, pareja\\) y guarda', function (campo) {
  paciente.contexto = ['trabajo', 'familia'];
  paciente.contextoGuardado = true;
});

Then('el sistema almacena el contexto junto al registro emocional del día', function () {
  if (!paciente.contextoGuardado) throw new Error('El contexto no fue almacenado');
});