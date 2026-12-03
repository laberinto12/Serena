const { Given, When, Then } = require('@cucumber/cucumber');

let terapeuta = {};
let paciente = {};
let sistema = {};

Given('el terapeuta abre el perfil del paciente', function () {
  // El terapeuta entra a la ficha del paciente para personalizar su tratamiento
  terapeuta.pacienteActual = 'Paciente-123';
  sistema.tecnicasRecomendadas = [];
});

When('selecciona técnicas de la biblioteca o añade una propia y las marca como {string}', function (estado) {
  // El terapeuta elige técnicas para el paciente
  const tecnicasAsignadas = [
    { nombre: 'Respiración Diafragmática', fuente: 'Biblioteca' },
    { nombre: 'Caminata consciente de 5 minutos', fuente: 'Propia del terapeuta' }
  ];

  // El sistema las marca como recomendadas
  sistema.tecnicasRecomendadas = tecnicasAsignadas.map(tecnica => ({
    ...tecnica,
    etiqueta: estado // "recomendadas"
  }));

  // Simulamos que el paciente ahora refresca su app
  paciente.listaTecnicasVisibles = sistema.tecnicasRecomendadas;
});

Then('esas técnicas aparecen destacadas en la app del paciente', function () {
  // Verificamos de forma simple que el paciente reciba las técnicas con la etiqueta correcta
  if (paciente.listaTecnicasVisibles.length === 0) {
    throw new Error('El paciente no recibió ninguna técnica en su aplicación.');
  }

  const todasDestacadas = paciente.listaTecnicasVisibles.every(tecnica => tecnica.etiqueta === 'recomendadas');

  if (!todasDestacadas) {
    throw new Error('Hay técnicas asignadas que no aparecen destacadas como recomendadas.');
  }
});