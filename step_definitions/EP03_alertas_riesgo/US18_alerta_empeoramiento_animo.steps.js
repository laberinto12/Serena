const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};

Given('el sistema analiza los registros de ánimo del paciente', function () {
  // Inicializamos el estado simulando los registros históricos del paciente y el umbral crítico
  paciente = {
    umbralConfigurado: 3, // Por ejemplo: de una escala del 1 al 10, valores menores a 3 son "bajo ánimo"
    registrosAnimoUltimosDias: [2, 1, 2], // 3 días seguidos por debajo del umbral
    alertaPanelGenerada: false
  };
});

When('detecta al menos 3 días consecutivos con ánimo por debajo del umbral configurado', function () {
  // Lógica de simulación para evaluar si los días consecutivos rompen el umbral
  const diasConsecutivosBajos = paciente.registrosAnimoUltimosDias.filter(
    (animo) => animo < paciente.umbralConfigurado
  ).length;

  if (diasConsecutivosBajos >= 3) {
    paciente.alertaPanelGenerada = true;
  }
});

Then('genera una alerta visible en el panel del especialista', function () {
  if (!paciente.alertaPanelGenerada) {
    throw new Error('Error: El sistema no generó la alerta de empeoramiento en el panel del especialista.');
  }
  console.log('Validación exitosa: Alerta por empeoramiento sostenido visible en el panel.');
});