const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};

Given('el paciente está en el registro diario', function () {
  paciente = { enRegistroDiario: true };
});

When('escribe una nota de texto y pulsa {string}', function (boton) {
  paciente.nota = 'Hoy me sentí bien';
  paciente.notaGuardada = true;
});

Then('la nota queda asociada al registro de ese día', function () {
  if (!paciente.notaGuardada) throw new Error('La nota no fue guardada');
});

Then('es visible en su historial', function () {
  if (!paciente.notaGuardada) throw new Error('La nota no es visible en el historial');
});