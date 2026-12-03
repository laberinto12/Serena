const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};
let sistema = {};

Given('el paciente tiene al menos 7 días de sueño registrados', function () {
  // Simulamos que el paciente ya tiene sus registros completos de una semana
  paciente.diasRegistrados = 7;
});

When('el terapeuta o el paciente selecciona {string} y elige un período', function (pantalla) {
  paciente.pantallaSeleccionada = pantalla;
  paciente.periodoElegido = 'Última semana';

  // El sistema procesa y genera el gráfico porque cumple con los días requeridos
  if (paciente.diasRegistrados >= 7) {
    sistema.graficoSuenoVisible = true;
    sistema.mensajeError = null;
  }
});

Then('el sistema muestra un gráfico con horas dormidas y calidad por día en ese período', function () {
  if (!sistema.graficoSuenoVisible) {
    throw new Error('El gráfico de sueño no se mostró en pantalla.');
  }
});

Given('el paciente tiene menos de 7 días de sueño registrados', function () {
  // El paciente es nuevo o no ha registrado sus datos completos
  paciente.diasRegistrados = 3;
});

When('se intenta visualizar el gráfico de sueño', function () {
  // El sistema evalúa si se puede mostrar el gráfico
  if (paciente.diasRegistrados < 7) {
    sistema.graficoSuenoVisible = false;
    sistema.mensajeError = 'Aún no hay suficientes datos para generar el gráfico.';
  }
});

Then('el sistema muestra un mensaje indicando que aún no hay suficientes datos', function () {
  if (!sistema.mensajeError) {
    throw new Error('El sistema no mostró la advertencia de datos insuficientes.');
  }
});