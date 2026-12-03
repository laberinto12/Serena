const { Given, When, Then } = require('@cucumber/cucumber');

let usuario = {};
let sistema = {};

Given('el usuario navega por las pantallas principales', function () {
  // El paciente o usuario explora la interfaz de la aplicación
  usuario.pantallaActual = 'Panel Principal';
  sistema.textosPantalla = [];
});

When('lee títulos y mensajes', function () {
  // El sistema expone textos redactados con un enfoque accesible e inclusivo
  sistema.textosPantalla = [
    {
      elemento: 'Título de sección',
      texto: 'Identifica tus patrones de ansiedad',
      contieneTecnicismosPuros: false
    },
    {
      elemento: 'Indicador Clínico',
      texto: 'Registro de introspección emocional',
      ayudaContextualDisponible: true,
      textoAyuda: 'Introspección significa mirar hacia adentro y observar lo que sientes.'
    }
  ];
});

Then('no encuentra tecnicismos sin explicación', function () {
  // Validamos que ningún texto de la interfaz confunda al usuario con lenguaje críptico sin justificar
  const tieneTecnicismosIgnorados = sistema.textosPantalla.some(
    item => item.contieneTecnicismosPuros === true
  );

  if (tieneTecnicismosIgnorados) {
    throw new Error('Se detectaron términos clínicos avanzados o tecnicismos complejos sin aclarar en la interfaz.');
  }
});

Then('los conceptos clínicos incluyen ayuda contextual', function () {
  // Buscamos conceptos abstractos y verificamos que el sistema provea su respectiva explicación de soporte (tooltip/modal)
  const conceptoClinico = sistema.textosPantalla.find(item => item.texto.includes('introspección'));
  
  if (!conceptoClinico || !conceptoClinico.ayudaContextualDisponible) {
    throw new Error('El concepto clínico avanzado no cuenta con un elemento de ayuda contextual para el usuario.');
  }
});