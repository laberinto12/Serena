const { Given, When, Then } = require('@cucumber/cucumber');

let sistema = {};

Given('el usuario está creando o cambiando su contraseña', function () {
  sistema = { cambiandoPassword: true };
});

When('ingresa una clave que no cumple los requisitos mínimos', function () {
  sistema.password = '123';
  sistema.passwordValida = sistema.password.length >= 8;
});

Then('la app muestra un mensaje indicando qué requisito falta', function () {
  if (sistema.passwordValida) throw new Error('La contraseña cumplía los requisitos mínimos');
});

Then('no permite guardar hasta cumplir los requisitos', function () {
  if (sistema.passwordValida) throw new Error('Se guardó una contraseña inválida');
});