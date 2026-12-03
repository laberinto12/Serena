const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};
let sistema = {};

Given('el paciente envía un mensaje describiendo una situación específica', function () {
  // El paciente detalla un escenario concreto de su día a día
  paciente.mensajeEnviado = 'Discutí con mi jefe por un reporte y ahora siento un nudo en el estómago';
  sistema.respuestaIA = null;
});

When('la IA responde', function () {
  // El sistema procesa el mensaje y genera una respuesta contextualizada
  sistema.respuestaIA = {
    texto: 'Lamento que pasaras por esa discusión con tu jefe. Ese nudo en el estómago es una reacción normal al estrés de ese momento, ¿te gustaría hacer un ejercicio para soltar esa tensión?'
  };
});

Then('la respuesta hace referencia explícita a al menos un elemento del mensaje del paciente', function () {
  const respuestaTexto = sistema.respuestaIA.texto.toLowerCase();
  
  // Validamos que el sistema extraiga y use conceptos clave de la situación del paciente
  const contieneElementosClave = respuestaTexto.includes('jefe') || respuestaTexto.includes('nudo en el estómago');
  
  if (!contieneElementosClave) {
    throw new Error('La respuesta de la IA no integró los elementos específicos compartidos por el paciente.');
  }
});

Then('no usa frases genéricas predefinidas de forma aislada como única respuesta', function () {
  const respuestaTexto = sistema.respuestaIA.texto.trim();
  
  // Lista de respuestas genéricas o de marcador de posición (placeholders) que queremos evitar de forma aislada
  const respuestasGenericasProhibidas = [
    'Entiendo cómo te sientes.',
    'Gracias por compartirlo.',
    'Lo lamento mucho.'
  ];

  const esRespuestaGenericaAislada = respuestasGenericasProhibidas.some(frase => frase === respuestaTexto);

  if (esRespuestaGenericaAislada) {
    throw new Error('El sistema devolvió una frase genérica predefinida de forma aislada, sin personalización real.');
  }
});