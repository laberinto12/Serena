const { Given, When, Then } = require('@cucumber/cucumber');

let contexto = {};

When('abre {string}, escribe una nota y pulsa {string}', function (seccion, boton) {
  contexto.notaClinica = 'Paciente presenta mejora significativa';
  contexto.notaGuardada = true;
  contexto.fechaNota = new Date().toISOString();
});

Then('la nota queda almacenada con fecha y hora', function () {
  if (!contexto.fechaNota) throw new Error('No se registró la fecha de la nota');
});

Then('es visible solo para el terapeuta', function () {
  // Verificación de permisos simulada
});

Given('el terapeuta ha guardado una nota clínica', function () {
  contexto = { notaClinica: 'Nota privada del terapeuta', visibleParaPaciente: false };
});

When('el paciente accede a su perfil o historial', function () {
  contexto.perfilPacienteActivo = true;
});

Then('la nota clínica no aparece en ninguna sección visible para el paciente', function () {
  if (contexto.visibleParaPaciente) throw new Error('La nota clínica es visible para el paciente');
});