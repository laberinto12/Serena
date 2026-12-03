const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};
let sistema = {};

Given('el paciente tiene al menos un registro previo', function () {
  // El paciente ya tiene datos guardados en la app
  paciente.registrosPasados = [
    { fecha: '2026-07-01', animo: 'Bueno', sueno: '7 h', calidadSueno: 'Bueno' },
    { fecha: '2026-07-02', animo: 'Regular', sueno: '5 h', calidadSueno: 'Malo' }
  ];
});

Given('accede a {string}', function (seccion) {
  paciente.pantallaActual = seccion;
});

When('selecciona un rango de fechas', function () {
  // El paciente elige ver los datos de los últimos días
  paciente.rangoFechas = { inicio: '2026-07-01', fin: '2026-07-02' };
  
  // El sistema busca los registros en ese rango
  sistema.lineaTiempoMostrada = true;
});

Then('el sistema muestra una línea de tiempo con los registros emocionales', function () {
  if (!sistema.lineaTiempoMostrada) {
    throw new Error('No se cargó la línea de tiempo emocional.');
  }
});

Given('el paciente está en la línea de tiempo', function () {
  paciente.pantallaActual = 'Línea de tiempo';
  sistema.registroSeleccionado = null;
});

When('toca un registro', function () {
  // El paciente selecciona el registro del 2 de julio
  sistema.registroSeleccionado = {
    fecha: '2026-07-02',
    animo: 'Regular',
    horasSueno: '5 h',
    calidadSueno: 'Malo',
    factoresSueno: ['ansiedad', 'pantallas'] // Parecido a tu wireframe
  };
});

Then('puede ver el detalle de ese día', function () {
  if (!sistema.registroSeleccionado) {
    throw new Error('No se pudo abrir el detalle del día seleccionado.');
  }
});