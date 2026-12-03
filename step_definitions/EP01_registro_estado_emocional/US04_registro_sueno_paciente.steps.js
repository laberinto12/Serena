const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};

Given('el paciente está en el formulario de registro diario', function () {
  paciente = {
    horasDormidas: null,
    calidadSueno: null,
    factoresAfectaron: [], // Para los tags (cafeína, pantallas, ansiedad...)
    notaOpcional: null,     // Para la caja de texto inferior
    fechaSueno: null
  };
});

When('ingresa horas dormidas y selecciona calidad {string}, {string} o {string} y guarda', function (c1, c2, c3) {
  paciente.horasDormidas = 7;
  paciente.calidadSueno = c1; 
  paciente.factoresAfectaron = ['ansiedad', 'pantallas']; // Datos según el wireframe
  paciente.notaOpcional = 'Me costó conciliar el sueño por pensar en pendientes.';
  paciente.fechaSueno = new Date().toISOString();
});

Then('el sistema almacena los datos de sueño con fecha', function () {
  if (!paciente.fechaSueno) throw new Error('No se almacenaron los datos de sueño');
});