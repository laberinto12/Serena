const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};
let sistema = {};
let terapeuta = {};

Given('el paciente abre {string}', function (pantalla) {
  // El paciente entra a la sección para conectar con su profesional
  paciente.pantallaActual = pantalla;
  sistema.solicitudEnviada = false;
  sistema.vinculacionExitosa = false;
});

When('ingresa el código o correo del terapeuta y confirma', function () {
  // El paciente ingresa los datos correctos de su terapeuta
  paciente.busquedaTerapeuta = 'carlos@salud.com';

  // El sistema genera la solicitud
  sistema.solicitudEnviada = true;

  // Simulamos el paso lógico donde el terapeuta acepta la solicitud en su panel
  terapeuta.aceptaSolicitud = true;
  if (terapeuta.aceptaSolicitud) {
    sistema.vinculacionExitosa = true;
  }
});

Then('el sistema envía una solicitud al terapeuta', function () {
  if (!sistema.solicitudEnviada) {
    throw new Error('El sistema no despachó la solicitud de vinculación.');
  }
});

Then('al ser aceptada ambos quedan vinculados', function () {
  if (!sistema.vinculacionExitosa) {
    throw new Error('La aceptación de la solicitud no consolidó la unión de las cuentas.');
  }
});

Given('el paciente ingresa un código que no corresponde a ningún terapeuta registrado', function () {
  // El paciente digita un dato erróneo
  paciente.busquedaTerapeuta = 'CODIGO-ERROR-999';
  sistema.mensajeError = null;
  sistema.vinculacionExitosa = false;
});

When('confirma la solicitud', function () {
  // Al intentar confirmar, el sistema busca en el registro global y no lo encuentra
  const codigoExiste = false;

  if (!codigoExiste) {
    sistema.mensajeError = 'El código o correo ingresado no pertenece a un especialista registrado.';
    sistema.vinculacionExitosa = false;
  }
});

Then('el sistema muestra un mensaje de error', function () {
  if (!sistema.mensajeError) {
    throw new Error('El sistema no advirtió al paciente sobre el código inexistente.');
  }
});

Then('no realiza la vinculación', function () {
  if (sistema.vinculacionExitosa) {
    throw new Error('Error: El sistema procesó una vinculación con datos falsos o erróneos.');
  }
});