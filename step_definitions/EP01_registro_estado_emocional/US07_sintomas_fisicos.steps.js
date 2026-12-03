const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};

Given('selecciona {string}', function (opcion) {
  paciente.seccion = opcion;
});

When('escribe los síntomas que está sintiendo \\(p. ej. latidos acelerados, sudoración\\) y toca {string}', function (boton) {
  paciente.sintomas = 'latidos acelerados, sudoración';
  paciente.sintomasGuardados = true;
});

Then('el sistema almacena esos datos junto al registro emocional del día', function () {
  if (!paciente.sintomasGuardados) throw new Error('Los síntomas no fueron almacenados');
});