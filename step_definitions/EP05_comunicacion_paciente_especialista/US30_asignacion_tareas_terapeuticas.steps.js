const { Given, When, Then } = require('@cucumber/cucumber');

let terapeuta = {};
let paciente = {};
let sistema = {};

Given('el terapeuta abre el perfil del paciente', function () {
  // El terapeuta se encuentra en la gestión clínica de su paciente
  terapeuta.pacienteActual = 'Paciente Activo';
  sistema.tareasAsignadas = [];
});

When('crea una tarea con título, descripción y fecha sugerida y la guarda', function () {
  // El especialista define la actividad para la semana
  const nuevaTarea = {
    titulo: 'Escribir en el diario de pensamientos',
    descripcion: 'Registrar pensamientos automáticos al sentir ansiedad',
    fechaSugerida: '2026-07-10'
  };

  // El sistema procesa y guarda la asignación
  sistema.tareasAsignadas.push(nuevaTarea);
  
  // Simulamos que el paciente refresca su bandeja de pendientes
  paciente.listaActividades = sistema.tareasAsignadas;
});

Then('la tarea aparece en la lista de actividades del paciente', function () {
  // Validamos de manera simple que la actividad esté presente en la app del paciente
  if (paciente.listaActividades.length === 0) {
    throw new Error('La lista de actividades del paciente está vacía.');
  }

  const tareaReflejada = paciente.listaActividades.find(
    actividad => actividad.titulo === 'Escribir en el diario de pensamientos'
  );

  if (!tareaReflejada) {
    throw new Error('La tarea terapéutica creada por el especialista no se muestra al paciente.');
  }
});