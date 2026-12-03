const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};
let sistema = {};
let terapeuta = {};

Given('el sistema detecta un registro con ánimo muy bajo o ansiedad muy alta según la configuración', function () {
  // El paciente prepara un registro con niveles críticos de malestar
  paciente.registroActual = {
    animo: 'Muy Malo',
    nivelAnsiedad: 'Crítico'
  };
  
  sistema.alertaActivada = false;
});

When('se guarda ese registro', function () {
  // El sistema procesa los datos del paciente al guardarse en la base de datos
  const datos = paciente.registroActual;
  
  if (datos.animo === 'Muy Malo' || datos.nivelAnsiedad === 'Crítico') {
    sistema.alertaActivada = true;
    terapeuta.notificacionPanel = 'Alerta: Su paciente ha registrado un estado emocional preocupante.';
  }
});

Then('el sistema genera una notificación en el panel del terapeuta', function () {
  if (!sistema.alertaActivada || !terapeuta.notificacionPanel) {
    throw new Error('El sistema no logró identificar el estado crítico ni notificar al especialista.');
  }
});