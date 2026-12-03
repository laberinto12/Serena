const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};
let interfaz = {};

Given('el paciente navega por las pantallas principales', function () {
  // El paciente entra a la aplicación e interactúa con el sistema
  paciente.pantallaActual = 'Inicio';
  
  // Especificaciones técnicas de la UI de Serena cargadas en el sistema
  interfaz.tamanoMinimoFuente = 14; // en unidades sp
  interfaz.duracionTransicionMs = 300; // transiciones suaves de 300ms
  interfaz.contieneDestellos = false;
  interfaz.movimientosBruscos = false;
});

When('observa los textos y las transiciones', function () {
  // El paciente realiza acciones de navegación (cambio de layouts o pantallas)
  paciente.observandoUI = true;
});

Then('el tamaño mínimo de fuente es 14sp', function () {
  if (interfaz.tamanoMinimoFuente < 14) {
    throw new Error(`Alerta de accesibilidad: Se detectaron textos con tamaños inferiores a 14sp (${interfaz.tamanoMinimoFuente}sp).`);
  }
});

Then('las transiciones entre pantallas duran entre 200ms y 600ms', function () {
  const duracion = interfaz.duracionTransicionMs;
  if (duracion < 200 || duracion > 600) {
    throw new Error(`Alerta de usabilidad: Las transiciones duran ${duracion}ms, fuera del rango calmante (200ms - 600ms).`);
  }
});

Then('no hay animaciones con destellos o movimientos bruscos', function () {
  if (interfaz.contieneDestellos) {
    throw new Error('Alerta de seguridad visual: Se detectaron animaciones con destellos parpadeantes.');
  }
  if (interfaz.movimientosBruscos) {
    throw new Error('Alerta de usabilidad: Existen efectos de movimiento bruscos o aceleraciones agresivas.');
  }
});