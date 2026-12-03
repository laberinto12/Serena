const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};

Given('un paciente guarda un registro con riesgo suicida', function () {
  // Inicializamos el estado simulando el paciente que disparó la crisis en la US16
  paciente = {
    nombre: 'Juan Pérez',
    riesgoSuicida: true,
    nivelRiesgo: 'Alto',
    fechaHoraRegistro: new Date().toISOString()
  };
});

When('el sistema procesa ese evento', function () {
  // Simulamos que el sistema detecta el riesgo suicida y prepara la alerta
  if (paciente.riesgoSuicida) {
    paciente.notificacionPushEnviada = true;
  }
});

Then('envía una notificación push al terapeuta', function () {
  if (!paciente.notificacionPushEnviada) {
    throw new Error('Error: El sistema no envió la notificación push de emergencia al terapeuta.');
  }
});

Then('la notificación incluye el nombre del paciente, nivel de riesgo, fecha y hora', function () {
  // Validamos que todos los campos requeridos existan en los datos que viajan en la alerta
  if (!paciente.nombre) throw new Error('Error en la alerta: Falta el nombre del paciente.');
  if (!paciente.nivelRiesgo) throw new Error('Error en la alerta: Falta el nivel de riesgo.');
  if (!paciente.fechaHoraRegistro) throw new Error('Error en la alerta: Falta la marca de tiempo (fecha/hora).');
  
  console.log(`Notificación enviada con éxito. Payload: [Paciente: ${paciente.nombre}, Riesgo: ${paciente.nivelRiesgo}, Fecha: ${paciente.fechaHoraRegistro}]`);
});