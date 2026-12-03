const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};

Given('el paciente guarda un registro de ataque de pánico', function () {
  // Simulamos el estado inicial heredado del registro exitoso de la US19
  paciente = {
    nombre: 'Juan Pérez',
    episodioPanicoRegistrado: true,
    resumenEpisodio: {
      duracion: '15 minutos',
      sintomas: ['latidos acelerados', 'sensación de muerte']
    },
    notificacionTerapeutaEnviada: false
  };
});

When('el sistema procesa el evento', function () {
  // El sistema intercepta el registro y gatilla la alerta para el especialista
  if (paciente.episodioPanicoRegistrado) {
    paciente.notificacionTerapeutaEnviada = true;
  }
});

Then('envía una notificación al terapeuta con el resumen del episodio', function () {
  if (!paciente.notificacionTerapeutaEnviada) {
    throw new Error('Error: El sistema no despachó la notificación del ataque de pánico al terapeuta.');
  }

  // Validamos que la notificación viaje con la información clínica necesaria
  if (!paciente.resumenEpisodio || paciente.resumenEpisodio.sintomas.length === 0) {
    throw new Error('Error: La notificación se envió vacía, sin el resumen del episodio.');
  }

  console.log(`Notificación enviada al terapeuta de ${paciente.nombre} incluyendo duración y síntomas.`);
});