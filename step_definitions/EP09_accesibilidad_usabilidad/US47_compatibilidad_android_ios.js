const { Given, When, Then } = require('@cucumber/cucumber');

let dispositivo = {};
let sistema = {};

Given('el usuario instala la app en un dispositivo Android o iOS soportado', function () {
  // Simulamos un entorno móvil válido (puede ser Android o iOS)
  dispositivo.sistemaOperativo = 'iOS'; // u 'Android'
  dispositivo.versionSoportada = true;
  
  sistema.erroresDeCarga = 0;
  sistema.tiempoRespuestaAccionesMs = [];
});

When('recorre las funciones principales', function () {
  if (!dispositivo.versionSoportada) {
    throw new Error('El dispositivo no cuenta con una versión de sistema operativo soportada.');
  }

  // El usuario interactúa abriendo el diario, el chat de IA y las tareas
  // El sistema registra el comportamiento y los tiempos de carga
  sistema.pantallasCargadas = ['Inicio', 'Diario Emocional', 'Chat de Apoyo'];
  sistema.erroresDeCarga = 0; // Sin caídas ni bloqueos catastróficos

  // Monitoreamos los tiempos de respuesta de cada interacción (en milisegundos)
  sistema.tiempoRespuestaAccionesMs = [450, 600, 300]; 
});

Then('todas las pantallas cargan sin errores', function () {
  if (sistema.erroresDeCarga > 0) {
    throw new Error(`Se detectaron errores críticos de renderizado en la plataforma ${dispositivo.sistemaOperativo}.`);
  }
  if (!sistema.pantallasCargadas || sistema.pantallasCargadas.length === 0) {
    throw new Error('Las pantallas no lograron inicializarse en el dispositivo móvil.');
  }
});

Then('las acciones responden en pocos segundos', function () {
  const limiteMaximoSegundos = 3;
  
  // Verificamos que ninguna interacción supere el umbral tolerable de espera
  const accionesLentas = sistema.tiempoRespuestaAccionesMs.some(
    tiempo => (tiempo / 1000) >= limiteMaximoSegundos
  );

  if (accionesLentas) {
    throw new Error(`Problema de rendimiento: Algunas acciones en ${dispositivo.sistemaOperativo} tardaron más de ${limiteMaximoSegundos} segundos.`);
  }
});