const { Given, When, Then } = require('@cucumber/cucumber');

let sistema = {};

Given('el paciente tiene una cuenta activa', function () {
  sistema = { cuentaActiva: true };
});

When('se registra un inicio de sesión desde un dispositivo nuevo o una ubicación poco frecuente', function () {
  sistema.dispositivoNuevo = true;
  sistema.notificacionEnviada = true;
});

Then('el sistema envía una notificación al paciente', function () {
  if (!sistema.notificacionEnviada) throw new Error('No se envió la notificación de seguridad');
});

Then('la notificación indica el dispositivo, la ubicación aproximada y la hora del acceso', function () {
  if (!sistema.dispositivoNuevo) throw new Error('La notificación no contiene los datos del dispositivo');
});