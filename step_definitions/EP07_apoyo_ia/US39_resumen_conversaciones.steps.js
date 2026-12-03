const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};
let sistema = {};

Given('el paciente ha usado el chat de IA', function () {
  // El paciente ya tiene un historial acumulado de interacciones con el asistente
  paciente.historialChat = true;
  sistema.resumenesDisponibles = [
    { id: 1, tema: 'Ansiedad por exámenes universitarios', fecha: '2026-07-01', seleccionado: false },
    { id: 2, tema: 'Discusión laboral y síntomas físicos', fecha: '2026-07-03', seleccionado: false }
  ];
});

When('abre {string}', function (pantalla) {
  paciente.pantallaActual = pantalla;
  // El sistema expone la lista de resúmenes estructurados semánticamente por la IA
  sistema.listaMostrada = [...sistema.resumenesDisponibles];
});

Then('ve una lista de temas principales con fecha', function () {
  if (!sistema.listaMostrada || sistema.listaMostrada.length === 0) {
    throw new Error('No se cargó la lista de temas resumidos de la IA.');
  }

  const estructuraCorrecta = sistema.listaMostrada.every(
    item => 'tema' in item && 'fecha' in item
  );

  if (!estructuraCorrecta) {
    throw new Error('Los elementos de la lista carecen de un tema descriptivo o de su fecha correspondiente.');
  }
});

Then('puede elegir cuáles compartir con su terapeuta', function () {
  // El paciente selecciona el segundo resumen para su próxima sesión clínica
  const idACompartir = 2;
  const itemACompartir = sistema.listaMostrada.find(item => item.id === idACompartir);
  
  if (!itemACompartir) {
    throw new Error('No se encontró el elemento que el paciente desea seleccionar.');
  }

  // Se simula la acción de marcar el checkbox o toggle de selección
  itemACompartir.seleccionado = true;
  paciente.elementosCompartidos = sistema.listaMostrada.filter(item => item.seleccionado);

  if (paciente.elementosCompartidos.length === 0) {
    throw new Error('El sistema no permitió al paciente seleccionar y preparar los temas para el especialista.');
  }
});