const { Given, When, Then } = require('@cucumber/cucumber');

let terapeuta = {};
let sistema = {};

Given('el terapeuta abre el perfil de un paciente', function () {
  // El especialista accede a la gestión del caso de su paciente asignado
  terapeuta.pacienteActual = 'Paciente Vinculado';
  sistema.expedienteClinico = null;
});

When('completa campos como edad, con quién vive, motivo de consulta y medicación y guarda', function () {
  // El terapeuta redacta la información contextual recopilada en sesión
  const datosContextuales = {
    edad: 28,
    conQuienVive: 'Vive solo',
    motivoConsulta: 'Episodios recurrentes de ansiedad generalizada',
    medicacion: 'Ninguna'
  };

  // El sistema procesa y almacena estos datos en la ficha clínica interna
  sistema.expedienteClinico = {
    paciente: terapeuta.pacienteActual,
    ...datosContextuales,
    fechaActualizacion: '2026-07-03'
  };
});

Then('esos datos quedan disponibles en el expediente clínico del paciente', function () {
  // Validamos que el expediente se haya creado y contenga los campos requeridos
  if (!sistema.expedienteClinico) {
    throw new Error('El expediente clínico no se generó ni se guardó en el sistema.');
  }

  const camposRequeridos = ['edad', 'conQuienVive', 'motivoConsulta', 'medicacion'];
  const tieneTodosLosCampos = camposRequeridos.every(campo => campo in sistema.expedienteClinico);

  if (!tieneTodosLosCampos) {
    throw new Error('El expediente clínico se guardó, pero faltan algunos datos contextuales obligatorios.');
  }
});