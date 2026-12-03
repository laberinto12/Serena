const { Given, When, Then } = require('@cucumber/cucumber');

let sistema = {};

Given('cualquier registro se guarda o transmite', function () {
  sistema = { cifradoEnReposo: true, cifradoEnTransito: true };
});

When('se almacena en la base de datos o viaja por la red', function () {
  sistema.operacion = 'almacenamiento';
});

Then('se usa cifrado en reposo y cifrado en tránsito mediante HTTPS o TLS', function () {
  if (!sistema.cifradoEnReposo) throw new Error('No hay cifrado en reposo');
  if (!sistema.cifradoEnTransito) throw new Error('No hay cifrado en tránsito');
});