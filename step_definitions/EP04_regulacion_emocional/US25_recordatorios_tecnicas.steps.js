const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};
let sistema = {};

Given('el paciente configura recordatorios en una técnica', function () {
  paciente = {
    recordatorioConfigurado: {
      hora: '15:00',
      maximoPorDia: 1
    }
  };

  sistema = {
    notificacionesEnviadasHoy: 0,
    notificacionDespachada: false,
    mensajeEnviado: null
  };
});
When('llega la hora elegida', function () {
  const horaActual = '15:00';

  if (horaActual === paciente.recordatorioConfigurado.hora && sistema.notificacionesEnviadasHoy < paciente.recordatorioConfigurado.maximoPorDia) {
    sistema.notificacionDespachada = true;
    sistema.mensajeEnviado = 'Tómate un minuto para ti: ¿Practicamos tu técnica de respiración?';
    sistema.notificacionesEnviadasHoy++;
  }
});

Then('el sistema envía una notificación discreta invitando a practicar', function () {
  if (!sistema.notificacionDespachada || !sistema.mensajeEnviado) {
    throw new Error('El sistema no envió la notificación del recordatorio.');
  }
});
Then('la frecuencia no supera la configurada', function () {
  if (sistema.notificacionesEnviadasHoy > paciente.recordatorioConfigurado.maximoPorDia) {
    throw new Error('Se superó el límite de alertas permitidas para esta técnica hoy.');
  }
});
Given('el sistema ya envió un recordatorio para esa técnica hoy', function () {
  paciente = {
    recordatorioConfigurado: {
      horaSegundoRecordatorio: '19:00',
      maximoPorDia: 1
    }
  };

  sistema = {
    notificacionesEnviadasHoy: 1,
    notificacionDespachada: false
  };
});
When('llega la hora de un segundo recordatorio configurado', function () {
  const horaActual = '19:00';

  if (horaActual === paciente.recordatorioConfigurado.horaSegundoRecordatorio) {
    if (sistema.notificacionesEnviadasHoy >= paciente.recordatorioConfigurado.maximoPorDia) {
      sistema.notificacionDespachada = false;
    }
  }
});
Then('no se envía una nueva notificación para ese día', function () {
  if (sistema.notificacionDespachada) {
    throw new Error('Error: Se envió una notificación duplicada superando el límite diario configurado.');
  }
});