const { Given, When, Then } = require('@cucumber/cucumber');

let sistema = {};

Given('el usuario está creando una cuenta', function () {
  sistema = { creandoCuenta: true, aceptoTerminos: false };
});

When('llega a la pantalla de términos y condiciones', function () {
  sistema.enTerminos = true;
});

Then('debe marcar una casilla de aceptación antes de poder continuar', function () {
  if (sistema.aceptoTerminos) throw new Error('Se permitió continuar sin aceptar los términos');
});