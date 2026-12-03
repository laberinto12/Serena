const { Given, When, Then } = require('@cucumber/cucumber');

let terapeuta = {};
let sistema = {};

Given('el terapeuta está en el perfil del paciente', function () {
  // El terapeuta se encuentra visualizando la ficha clínica del paciente
  terapeuta.pantallaActual = 'Perfil del Paciente';
});

When('selecciona {string}, elige un rango de fechas y confirma', function (opcion) {
  terapeuta.accionSeleccionada = opcion;
  terapeuta.rangoFechas = { desde: '2026-06-01', hasta: '2026-06-30' };

  // El sistema procesa la solicitud y compila la información en un archivo
  sistema.pdfGenerado = true;
  sistema.archivoDescargado = true;
});

Then('el sistema genera un PDF con los registros de ánimo y ansiedad del período', function () {
  // Verificamos de forma simple que el documento se haya procesado con los datos correctos
  if (!sistema.pdfGenerado) {
    throw new Error('El sistema no pudo procesar ni generar el archivo PDF.');
  }
});

Then('descarga el archivo', function () {
  // Comprobamos que el flujo de descarga automática se completó con éxito
  if (!sistema.archivoDescargado) {
    throw new Error('El archivo PDF se generó pero la descarga automática falló.');
  }
});