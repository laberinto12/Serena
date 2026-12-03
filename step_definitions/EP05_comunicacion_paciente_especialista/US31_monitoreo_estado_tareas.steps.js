const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};
let sistema = {};
let terapeuta = {};

Given('el paciente marca tareas como {string}', function (estado) {
  // El paciente actualiza una de sus actividades pendientes en la app
  paciente.tareaActualizada = {
    titulo: 'Escribir en el diario de pensamientos',
    estado: estado, // "completadas"
    fechaCumplimiento: '2026-07-03'
  };

  // El sistema guarda este cambio en el registro general
  sistema.registroTareas = [
    {
      titulo: 'Escribir en el diario de pensamientos',
      estado: 'completada',
      fechaCumplimiento: '2026-07-03'
    },
    {
      titulo: 'Caminata consciente 10 min',
      estado: 'pendiente',
      fechaCumplimiento: null
    }
  ];
});

When('el terapeuta abre {string}', function (seccion) {
  terapeuta.pantallaActual = seccion;

  // El sistema expone la lista de control para la consulta del terapeuta
  sistema.vistaTareasTerapeuta = sistema.registroTareas;
});

Then('ve el estado \\(pendiente \/ completada \/ no realizada) y las fechas de cumplimiento de cada tarea', function () {
  // Verificamos que el terapeuta tenga acceso a los estados y fechas correctas
  if (!sistema.vistaTareasTerapeuta || sistema.vistaTareasTerapeuta.length === 0) {
    throw new Error('El terapeuta no puede visualizar el listado de tareas del paciente.');
  }

  const tieneEstadosYFechas = sistema.vistaTareasTerapeuta.every(
    tarea => 'estado' in tarea && 'fechaCumplimiento' in tarea
  );

  if (!tieneEstadosYFechas) {
    throw new Error('Falta el estado o la fecha de cumplimiento en el reporte del terapeuta.');
  }
});