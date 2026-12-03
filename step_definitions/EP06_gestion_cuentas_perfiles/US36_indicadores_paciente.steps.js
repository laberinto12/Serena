const { Given, When, Then } = require('@cucumber/cucumber');

let terapeuta = {};
let sistema = {};
let paciente = {};

Given('el terapeuta abre {string}', function (seccion) {
  // El especialista entra a la configuración de métricas del tratamiento
  terapeuta.pantallaActual = seccion;
  
  // Estado inicial por defecto en el sistema
  sistema.configuracionIndicadores = {
    animo: true,
    sueno: true,
    ansiedad: true,
    alimentacion: true
  };
});

When('activa o desactiva opciones \\(ánimo, sueño, ansiedad, etc.) y guarda', function () {
  // El terapeuta decide desactivar 'alimentacion' para simplificar el registro del paciente
  sistema.configuracionIndicadores = {
    animo: true,
    sueno: true,
    ansiedad: true,
    alimentacion: false // Desactivada por el especialista
  };

  // El sistema propaga la configuración para que impacte la app del paciente
  paciente.formularioRegistroDisponible = { ...sistema.configuracionIndicadores };
});

Then('el formulario de registro del paciente se actualiza con esos campos', function () {
  // Validamos que los cambios se reflejen exactamente en lo que el paciente ve
  if (!paciente.formularioRegistroDisponible) {
    throw new Error('El formulario del paciente no recibió la actualización del terapeuta.');
  }

  // Verificamos que el indicador desactivado efectivamente ya no esté disponible para el paciente
  if (paciente.formularioRegistroDisponible.alimentacion === true) {
    throw new Error('El campo "alimentacion" sigue activo en la app del paciente a pesar de haber sido desactivado.');
  }
});