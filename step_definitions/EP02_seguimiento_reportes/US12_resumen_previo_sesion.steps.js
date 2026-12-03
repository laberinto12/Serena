const { Given, When, Then } = require('@cucumber/cucumber');

let sesion = {};
let sistema = {};
let terapeuta = {};

Given('hay una sesión registrada en la app', function () {
  // Guardamos una cita en el estado
  sesion.existeCita = true;
  sesion.fechaHora = '2026-07-04T16:00:00Z'; 
});

Given('faltan 24 horas o menos para la sesión', function () {
  // Calculamos que la cita está muy cerca
  sesion.horasRestantes = 12; 
});

When('el sistema procesa el evento de proximidad de cita', function () {
  // Al estar a menos de 24 horas, el sistema recopila los datos del paciente
  if (sesion.existeCita && sesion.horasRestantes <= 24) {
    sistema.resumenGenerado = {
      emociones: ['Tristeza', 'Frustración'],
      ansiedadPromedio: 'Alta',
      eventosClave: ['Insomnio por pantallas', 'Crisis de estrés en el trabajo']
    };
    sistema.visibleEnPanel = true;
  }
});

Then('genera un resumen con emociones, niveles de ansiedad y eventos clave de los últimos 7 días', function () {
  if (!sistema.resumenGenerado) {
    throw new Error('El sistema no recopiló el resumen automático de los últimos 7 días.');
  }
});

Then('lo muestra en el panel del terapeuta', function () {
  if (!sistema.visibleEnPanel) {
    throw new Error('El resumen no se publicó en la vista del especialista.');
  }
});

Given('no hay ninguna sesión registrada próxima para ese paciente', function () {
  sesion.existeCita = false;
  sistema.resumenGenerado = null;
  sistema.visibleEnPanel = false;
});

When('el terapeuta revisa el panel', function () {
  terapeuta.panelAbierto = true;
  
  // El sistema detecta que no hay citas y prepara el mensaje correspondiente
  if (!sesion.existeCita) {
    sistema.mensajePanel = 'No hay citas próximas programadas para este paciente.';
  }
});

Then('no se muestra ningún resumen automático', function () {
  if (sistema.visibleEnPanel) {
    throw new Error('Error: Se está mostrando un resumen cuando no hay citas agendadas.');
  }
});

Then('aparece un mensaje indicando que no hay citas próximas', function () {
  if (!sistema.mensajePanel) {
    throw new Error('El panel está vacío y no muestra ningún mensaje de aviso.');
  }
});