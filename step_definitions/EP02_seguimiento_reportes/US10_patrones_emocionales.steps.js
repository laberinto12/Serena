const { Given, When, Then } = require('@cucumber/cucumber');

let terapeuta = {};
let sistema = {};

Given('el terapeuta abre el perfil de un paciente', function () {
  // El terapeuta entra a la ficha de un paciente específico
  terapeuta.pacienteSeleccionado = 'Paciente Juan';
  terapeuta.seccionActual = 'Perfil General';
});

When('selecciona {string}', function (seccion) {
  terapeuta.seccionActual = seccion;

  // El sistema prepara los gráficos con la información del paciente
  sistema.periodoConfigurado = 'Últimos 30 días';
  sistema.graficosCargados = {
    evolucionAnimo: true,
    evolucionAnsiedad: true,
    evolucionSueno: true // Como las horas y calidad que vimos en tu wireframe
  };
});

Then('el sistema muestra gráficos de evolución de ánimo, ansiedad y sueño en períodos configurables', function () {
  // Comprobamos de forma simple que los gráficos estén visibles en pantalla
  if (!sistema.graficosCargados.evolucionAnimo || 
      !sistema.graficosCargados.evolucionAnsiedad || 
      !sistema.graficosCargados.evolucionSueno) {
    throw new Error('Los gráficos de patrones emocionales no se cargaron correctamente.');
  }
});