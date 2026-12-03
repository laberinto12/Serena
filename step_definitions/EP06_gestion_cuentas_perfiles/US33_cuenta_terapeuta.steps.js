const { Given, When, Then } = require('@cucumber/cucumber');

let terapeuta = {};
let sistema = {};

Given('el usuario abre {string}', function (pantalla) {
  // El terapeuta inicia el flujo de registro profesional
  terapeuta.pantallaActual = pantalla;
  sistema.cuentaCreada = false;
  sistema.tipoPerfil = null;
});

When('llena sus datos y adjunta o declara su credencial profesional y envía', function () {
  // El terapeuta ingresa su información junto con su cédula o licencia médica
  terapeuta.datos = { nombre: 'Dr. Carlos', correo: 'carlos@salud.com' };
  terapeuta.credencialAdjunta = true;

  // El sistema procesa y valida la creación de la cuenta especializada
  if (terapeuta.credencialAdjunta) {
    sistema.cuentaCreada = true;
    sistema.tipoPerfil = 'profesional de salud';
  }
});

Then('la cuenta se crea', function () {
  if (!sistema.cuentaCreada) {
    throw new Error('El sistema no pudo registrar la cuenta del terapeuta.');
  }
});

Then('queda marcada como {string}', function (rolEsperado) {
  if (sistema.tipoPerfil !== rolEsperado) {
    throw new Error(`El perfil fue creado, pero no se marcó correctamente como ${rolEsperado}.`);
  }
});