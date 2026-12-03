const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};
let sistema = {};
let terapeuta = {};

Given('el paciente marca una técnica como {string}', function (estado) {
  // El paciente registra que completó una práctica en su aplicación
  paciente.tecnicaPracticada = {
    nombre: 'Respiración Diafragmática',
    estado: estado, // "realizada"
    fechaUso: '2026-07-03'
  };

  // El sistema guarda este evento en el historial de uso
  sistema.historialTecnicas = [
    { nombre: 'Respiración Diafragmática', fecha: '2026-07-01' },
    { nombre: 'Respiración Diafragmática', fecha: '2026-07-02' },
    { nombre: 'Respiración Diafragmática', fecha: '2026-07-03' }
  ];
});

When('el terapeuta abre {string}', function (seccion) {
  terapeuta.pantallaActual = seccion;

  // El sistema procesa el resumen para mostrárselo al terapeuta
  sistema.resumenTerapeuta = {
    totalVeces: sistema.historialTecnicas.length,
    fechas: sistema.historialTecnicas.map(t => t.fecha)
  };
});

Then('ve un resumen del número de veces y las fechas en que el paciente la utilizó', function () {
  // Verificamos que el resumen contenga los datos clave para el terapeuta
  if (!sistema.resumenTerapeuta) {
    throw new Error('El sistema no generó el resumen de uso para el terapeuta.');
  }

  if (sistema.resumenTerapeuta.totalVeces <= 0) {
    throw new Error('El contador de veces utilizadas está vacío o es incorrecto.');
  }

  if (sistema.resumenTerapeuta.fechas.length === 0) {
    throw new Error('No se encontraron las fechas en las que se realizó la técnica.');
  }
});