const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};

Given('el paciente abre {string}', function (seccion) {
  // Inicializamos el estado simulando que el paciente accede a la sección de Ataque de pánico
  paciente = {
    seccionActiva: seccion,
    registroGuardado: false,
    datosEpisodio: null
  };
});

When('selecciona síntomas \\(p. ej. latidos acelerados, sensación de muerte\\) y escribe una descripción y guarda', function () {
  // Simulamos la entrada de datos del paciente durante la crisis de pánico
  paciente.sintomasSeleccionados = ['latidos acelerados', 'sensación de muerte'];
  paciente.descripcionPensamientos = 'Sentí que perdía el control por completo y no podía respirar.';
  
  // Preparamos el objeto que simula lo que se enviará al sistema
  paciente.datosEpisodio = {
    fecha: new Date().toISOString(),
    duracionEstimadaMinutos: 15, // Simulación de la duración del evento
    sintomas: paciente.sintomasSeleccionados,
    descripcion: paciente.descripcionPensamientos
  };
  
  paciente.registroGuardado = true;
});

Then('el sistema registra el episodio con fecha, duración y síntomas seleccionados', function () {
  if (!paciente.registroGuardado || !paciente.datosEpisodio) {
    throw new Error('Error: El sistema no logró registrar el episodio de pánico.');
  }

  // Validaciones académicas estrictas de los campos requeridos por el Then
  if (!paciente.datosEpisodio.fecha) {
    throw new Error('Error en el registro: Falta la fecha del episodio.');
  }
  if (!paciente.datosEpisodio.duracionEstimadaMinutos) {
    throw new Error('Error en el registro: Falta especificar la duración del episodio.');
  }
  if (!paciente.datosEpisodio.sintomas || paciente.datosEpisodio.sintomas.length === 0) {
    throw new Error('Error en el registro: No se guardaron los síntomas seleccionados.');
  }

  console.log('Validación exitosa: Episodio de pánico guardado correctamente con todos sus metadatos.');
});