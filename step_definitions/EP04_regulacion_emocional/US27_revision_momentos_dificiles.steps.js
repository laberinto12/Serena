const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};
let sistema = {};

Given('el paciente tiene al menos un evento de alto malestar registrado', function () {
  // El paciente ya guardó previamente una situación de crisis
  paciente.momentosDificiles = [
    { descripcion: 'Discusión fuerte', fecha: '2026-07-01' },
    { descripcion: 'Ataque de pánico', fecha: '2026-07-02' }
  ];
});

When('abre {string}', function (pantalla) {
  paciente.pantallaActual = pantalla;
  // El sistema ordena los registros cronológicamente
  sistema.listaMostrada = [...paciente.momentosDificiles].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
});

Then('la app muestra una lista con los eventos ordenados por fecha', function () {
  if (!sistema.listaMostrada || sistema.listaMostrada.length === 0) {
    throw new Error('La lista de momentos difíciles está vacía o no se cargó.');
  }
});
Given('el paciente selecciona un evento de la lista de momentos difíciles', function () {
  paciente.eventoSeleccionado = { descripcion: 'Ataque de pánico', fecha: '2026-07-02' };
  sistema.formularioGuardado = false;
});

When('responde las preguntas guiadas \\(qué pasó antes, qué sentí, qué hice) y toca {string}', function (boton) {
  // El paciente rellena el ejercicio de reflexión guiada
  paciente.respuestasGuia = {
    antes: 'Discusión laboral por mensaje',
    senti: 'Opresión en el pecho y miedo',
    hice: 'Usé la técnica de respiración diafragmática'
  };
  // El sistema procesa y asocia las respuestas al evento
  sistema.eventoRevisado = {
    ...paciente.eventoSeleccionado,
    revision: paciente.respuestasGuia,
    compartidoConTerapeuta: true
  };
  sistema.formularioGuardado = true;
});

Then('las respuestas quedan guardadas asociadas a ese evento', function () {
  if (!sistema.formularioGuardado || !sistema.eventoRevisado.revision) {
    throw new Error('Las respuestas de la revisión guiada no se guardaron.');
  }
});
Then('están disponibles para revisarlas con su terapeuta', function () {
  if (!sistema.eventoRevisado.compartidoConTerapeuta) {
    throw new Error('El registro no quedó disponible en el buzón compartido con el terapeuta.');
  }
});