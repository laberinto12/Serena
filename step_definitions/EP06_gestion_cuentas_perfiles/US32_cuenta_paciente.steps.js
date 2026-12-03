const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};
let sistema = {};

Given('el usuario abre {string}', function (pantalla) {
  // El paciente inicia su interacción con la interfaz de registro
  paciente.pantallaActual = pantalla;
  sistema.cuentaCreada = false;
});

When('ingresa sus datos básicos y una contraseña válida y acepta los términos', function () {
  // Se simula la captura de datos correctos del paciente
  paciente.datos = { nombre: 'María', correo: 'maria@email.com' };
  paciente.contrasena = 'Serena2026!';
  paciente.aceptaTerminos = true;

  // El sistema procesa el registro exitoso
  if (paciente.aceptaTerminos && paciente.contrasena.length >= 8) {
    sistema.cuentaCreada = true;
    paciente.pantallaActual = 'Onboarding Inicial';
  }
});

Then('el sistema crea la cuenta', function () {
  if (!sistema.cuentaCreada) {
    throw new Error('El sistema no pudo registrar la cuenta con los datos provistos.');
  }
});

Then('lo dirige al onboarding inicial', function () {
  if (paciente.pantallaActual !== 'Onboarding Inicial') {
    throw new Error('El paciente no fue redirigido a la pantalla de bienvenida.');
  }
});

Given('el usuario llena el formulario de creación de cuenta', function () {
  // El paciente se encuentra completando sus datos
  paciente.datos = { nombre: 'María', correo: 'maria@email.com' };
  paciente.aceptaTerminos = true;
  sistema.cuentaCreada = false;
  sistema.mensajeError = null;
  sistema.permiteContinuar = true;
});
When('ingresa una contraseña que no cumple los requisitos mínimos', function () {
  // Contraseña débil (demasiado corta)
  paciente.contrasena = '123';

  // El sistema evalúa la robustez de la clave
  if (paciente.contrasena.length < 8) {
    sistema.cuentaCreada = false;
    sistema.mensajeError = 'La contraseña debe incluir al menos 8 caracteres.';
    sistema.permiteContinuar = false;
  }
});
Then('el sistema muestra un mensaje indicando qué requisito falta', function () {
  if (!sistema.mensajeError) {
    throw new Error('La contraseña insegura fue aceptada sin mostrar ninguna advertencia.');
  }
});
Then('no permite continuar', function () {
  if (sistema.permiteContinuar || sistema.cuentaCreada) {
    throw new Error('Error: El sistema permitió avanzar a pesar de la contraseña inválida.');
  }
});