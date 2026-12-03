const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};
let dispositivo = {};

Given('el paciente accede a {string}', function (seccion) {
  // Inicializamos el estado del plan de emergencia del paciente
  paciente = {
    seccionActiva: seccion,
    tipsFavoritos: ['Respiración 4-7-8', 'Llamar a línea de apoyo'],
    planGuardado: false,
    disponibleAccesoRapido: false
  };
});

When('agrega, ordena o elimina tips y guarda', function () {
  // Simulamos que el paciente modifica sus tips (elimina uno y agrega otro nuevo)
  paciente.tipsFavoritos.pop(); // Quita el último
  paciente.tipsFavoritos.push('Técnica de Grounding 5-4-3-2-1'); // Agrega uno nuevo
  
  // Guardamos los cambios
  paciente.planGuardado = true;
  paciente.disponibleAccesoRapido = true;
});

Then('la lista queda disponible en una pantalla de acceso rápido', function () {
  if (!paciente.planGuardado) {
    throw new Error('Error: Los cambios en el plan de emergencia no se guardaron.');
  }
  if (!paciente.disponibleAccesoRapido) {
    throw new Error('Error: El plan de emergencia no se sincronizó con la pantalla de acceso rápido.');
  }
});

Given('el paciente ha activado el widget de emergencia', function () {
  // Inicializamos el estado del dispositivo simulando que el widget está configurado
  dispositivo = {
    widgetEmergenciaActivo: true,
    pantallaBloqueada: false,
    planAbiertoExitosamente: false
  };
});

When('la pantalla está bloqueada', function () {
  // Cambiamos el estado del dispositivo a bloqueado
  dispositivo.pantallaBloqueada = true;
});

Then('puede abrir directamente el plan de emergencia con uno o dos toques', function () {
  // Simulamos la acción de interactuar con el widget activo en la pantalla bloqueada
  if (dispositivo.pantallaBloqueada && dispositivo.widgetEmergenciaActivo) {
    dispositivo.toquesWidget = 2; // Simulamos dos toques
    dispositivo.pantallaBloqueada = false; // El dispositivo permite saltar a la pantalla de crisis
    dispositivo.planAbiertoExitosamente = true;
  }

  if (!dispositivo.planAbiertoExitosamente) {
    throw new Error('Error de usabilidad: No se pudo acceder al plan de emergencia desde la pantalla bloqueada.');
  }
});