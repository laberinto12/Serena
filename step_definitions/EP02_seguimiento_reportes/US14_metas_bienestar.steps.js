const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};
let sistema = {};

Given('el paciente tiene metas de bienestar configuradas', function () {
  paciente.metas = [
    { titulo: 'Caminar diariamente', avanceActual: 80, avanceAnterior: 60 }
  ];
});

When('abre {string}', function (pantalla) {
  paciente.pantallaActual = pantalla;
  if (paciente.metas && paciente.metas.length > 0) {
    sistema.vistaMetas = { mostrarPorcentajes: true, mostrarComparativa: true };
  }
});

Then('el sistema muestra el porcentaje de avance de cada meta', function () {
  if (!sistema.vistaMetas || !sistema.vistaMetas.mostrarPorcentajes) {
    throw new Error('No se están mostrando los porcentajes de progreso.');
  }
});

Then('muestra una comparativa con el período anterior', function () {
  if (!sistema.vistaMetas || !sistema.vistaMetas.mostrarComparativa) {
    throw new Error('Falta la sección comparativa.');
  }
});

Given('el paciente no tiene metas de bienestar configuradas', function () {
  paciente.metas = [];
  sistema.vistaMetas = null;
});

// Aquí está el When declarado explícitamente para este escenario
When('abre "Mis metas"', function () {
  paciente.pantallaActual = 'Mis metas';
  if (paciente.metas.length === 0) {
    sistema.mensajeInvitacion = '¡Aún no tienes metas! Define tu primer objetivo de bienestar aquí.';
  }
});

Then('el sistema muestra un mensaje invitándolo a crear su primera meta', function () {
  if (!sistema.mensajeInvitacion) {
    throw new Error('No se mostró el mensaje de invitación.');
  }
});