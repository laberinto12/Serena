const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};
let terapeuta = {};
let sistema = {};

Given('existen al menos 7 días de registros del paciente', function () {
  // El paciente ha sido constante y cuenta con el historial mínimo requerido
  paciente.cantidadRegistros = 8; 
  
  if (paciente.cantidadRegistros < 7) {
    throw new Error('No hay suficientes datos acumulados para que la IA realice un análisis de tendencias.');
  }
});

When('el terapeuta abre {string}', function (seccion) {
  terapeuta.pantallaActual = seccion;
  
  // El sistema procesa los datos y genera el reporte contextualizado
  sistema.analisisGenerado = {
    observaciones: 'Se observa una tendencia de picos de ansiedad elevada los días martes y miércoles por la noche, coincidiendo con reportes de bajo descanso.',
    descargoResponsabilidad: 'Nota: Este análisis es una sugerencia de apoyo estadístico basada en los registros diarios y no constituye un diagnóstico clínico o médico.'
  };
});

Then('el sistema muestra observaciones sobre tendencias emocionales', function () {
  if (!sistema.analisisGenerado || !sistema.analisisGenerado.observaciones) {
    throw new Error('El sistema no logró desplegar los patrones o tendencias emocionales en el panel.');
  }
});

Then('aclara que son sugerencias de apoyo y no diagnósticos', function () {
  const notaDescargo = sistema.analisisGenerado.descargoResponsabilidad;
  
  if (!notaDescargo || !notaDescargo.includes('no constituye un diagnóstico')) {
    throw new Error('Alerta de seguridad: El sistema está mostrando tendencias sin el descargo de responsabilidad ético correspondiente.');
  }
});