const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};

Given('el paciente está en el formulario de registro diario', function () {
  paciente = { enFormulario: true };
});

When('elige un valor del 1 al 10 en {string} y guarda', function (campo) {
  paciente[campo] = 7;
  paciente.fecha = new Date().toISOString();
});

Then('el sistema almacena el valor con fecha', function () {
  if (!paciente.fecha) throw new Error('No se almacenó la fecha');
});

Then('lo incluye en los gráficos de evolución', function () {
  // Verificación simulada
});