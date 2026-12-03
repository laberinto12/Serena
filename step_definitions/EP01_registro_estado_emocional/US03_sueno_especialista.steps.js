const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};

Given('el paciente ha registrado su sueño por al menos 3 días', function () {
  paciente = { diasSueno: 5 };
});

When('el especialista abre el perfil del paciente y selecciona {string}', function (seccion) {
  paciente.seccionActiva = seccion;
});

Then('la app muestra una vista con horas dormidas y calidad por día', function () {
  if (paciente.diasSueno < 3) throw new Error('No hay suficientes días registrados');
});

Then('muestra un resumen gráfico del período seleccionado', function () {
  // Verificación simulada
});

Given('el paciente tiene menos de 3 días de sueño registrados', function () {
  paciente = { diasSueno: 1 };
});

When('el especialista selecciona {string}', function (seccion) {
  paciente.seccionActiva = seccion;
});

Then('la app muestra un mensaje indicando que aún no hay datos suficientes para mostrar el resumen', function () {
  if (paciente.diasSueno >= 3) throw new Error('Hay suficientes datos pero se mostró el mensaje de error');
});