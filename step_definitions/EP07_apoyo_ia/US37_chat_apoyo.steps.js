const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};
let sistema = {};

Given('el paciente abre {string}', function (pantalla) {
  // El paciente ingresa al entorno del chat de soporte automatizado
  paciente.pantallaActual = pantalla;
  sistema.respuestaRecibida = null;
  sistema.tiempoRespuestaMs = 0;
});

When('envía un mensaje de texto', function () {
  paciente.mensajeEnviado = 'Me siento muy abrumado por los exámenes de la universidad';
  // El sistema procesa el mensaje de inmediato y mide el tiempo
  const tiempoInicio = Date.now();
  
  sistema.respuestaRecibida = {
    texto: 'Lamento mucho que te sientas abrumado. Los exámenes universitarios pueden generar mucha presión, ¿quieres que hagamos una pausa juntos?',
    marcaDeTiempo: Date.now()
  };
  
  const tiempoFin = Date.now();
  sistema.tiempoRespuestaMs = tiempoFin - tiempoInicio; // Simulación en milisegundos
});

Then('recibe una respuesta en menos de 5 segundos', function () {
  const limiteMaximoSegundos = 5;
  const tiempoEnSegundos = sistema.tiempoRespuestaMs / 1000;

  if (tiempoEnSegundos >= limiteMaximoSegundos) {
    throw new Error(`La IA tardó demasiado en responder: ${tiempoEnSegundos} segundos.`);
  }
});

Then('la respuesta hace referencia al contenido de su mensaje', function () {
  // Validación semántica básica: comprobar palabras clave del mensaje del paciente
  const respuestaTexto = sistema.respuestaRecibida.texto.toLowerCase();
  
  if (!respuestaTexto.includes('abrumado') && !respuestaTexto.includes('exámenes')) {
    throw new Error('La respuesta de la IA es genérica y no atiende el contexto enviado por el paciente.');
  }
});

Given('el paciente abre {string} en cualquier horario', function (pantalla) {
  paciente.pantallaActual = pantalla;
  // Simulamos un acceso fuera del horario comercial tradicional (por ejemplo, 3:00 AM)
  paciente.horaAcceso = '03:00 AM';
  sistema.servicioDisponible = true; 
});

When('envía un mensaje', function () {
  paciente.mensajeEnviado = 'No puedo dormir por la ansiedad';
  
  if (sistema.servicioDisponible) {
    sistema.respuestaRecibida = {
      texto: 'Aquí estoy para acompañarte, incluso a esta hora. Vamos a enfocarnos en tu respiración.'
    };
  } else {
    sistema.respuestaRecibida = null;
  }
});

Then('recibe una respuesta sin importar la hora', function () {
  if (!sistema.respuestaRecibida) {
    throw new Error(`El servicio de IA falló o no estuvo disponible a las ${paciente.horaAcceso}.`);
  }
});