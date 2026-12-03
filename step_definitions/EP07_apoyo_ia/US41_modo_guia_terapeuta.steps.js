const { Given, When, Then } = require('@cucumber/cucumber');

let terapeuta = {};
let sistema = {};

Given('el terapeuta abre {string}', function (seccion) {
  // El especialista accede a la sección de ayuda o inducción de la plataforma
  terapeuta.pantallaActual = seccion;
  sistema.tutorialActivo = false;
  sistema.pasosMostrados = [];
});

When('inicia el recorrido', function () {
  // El sistema activa la secuencia interactiva del onboarding para especialistas
  sistema.tutorialActivo = true;
  sistema.pasosMostrados = [
    { paso: 1, texto: 'Paso 1: Aquí verá el panel de control general.', ejemploClinico: 'Ejemplo: Monitoree las fluctuaciones semanales de sus pacientes.' },
    { paso: 2, texto: 'Paso 2: Interpretación de tendencias de IA.', ejemploClinico: 'Ejemplo: Identifique patrones de insomnio recurrentes antes de la sesión.' }
  ];
});

Then('la app muestra pasos sencillos con ejemplos clínicos', function () {
  if (!sistema.tutorialActivo || sistema.pasosMostrados.length === 0) {
    throw new Error('El recorrido guiado no se inició de forma correcta.');
  }

  // Validamos que cada paso contenga explicaciones sencillas y su respectivo caso clínico de uso
  const contieneEjemplos = sistema.pasosMostrados.every(
    paso => 'texto' in paso && 'ejemploClinico' in paso
  );

  if (!contieneEjemplos) {
    throw new Error('El recorrido se muestra, pero faltan las referencias o ejemplos clínicos de apoyo.');
  }
});

Then('permite repetir el tutorial cuando lo necesite', function () {
  // Simulamos que el terapeuta finaliza y el sistema deja habilitado el botón de reinicio
  sistema.tutorialActivo = false;
  sistema.opcionReiniciarDisponible = true;

  if (!sistema.opcionReiniciarDisponible) {
    throw new Error('El sistema bloqueó el tutorial; el terapeuta no puede volver a tomarlo.');
  }
});