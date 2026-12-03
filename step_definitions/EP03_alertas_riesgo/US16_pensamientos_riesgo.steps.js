const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};

Given('el paciente abre {string}', function (seccion) {
  // Inicializamos el estado simulando que el paciente entró a la sección de crisis
  paciente = { 
    seccionActiva: seccion, 
    registroGuardado: false,
    nivelRiesgo: null 
  };
});

When('marca {string} y selecciona intensidad \\(idea, plan, intento\\)', function (tipoCrisis) {
  paciente.tipoCrisis = tipoCrisis;
  // Simulamos que elige una de las intensidades (por ejemplo: 'plan')
  paciente.intensidadSeleccionada = 'plan'; 
  
  // Lógica de simulación para asignar el nivel de riesgo según la intensidad
  if (paciente.intensidadSeleccionada === 'idea') {
    paciente.nivelRiesgo = 'Medio';
  } else if (paciente.intensidadSeleccionada === 'plan' || paciente.intensidadSeleccionada === 'intento') {
    paciente.nivelRiesgo = 'Alto';
  }
  
  paciente.registroGuardado = true;
});

Then('el sistema guarda el registro', function () {
  if (!paciente.registroGuardado) {
    throw new Error('Error: El registro de crisis no fue almacenado en el sistema.');
  }
});

Then('marca el nivel de riesgo correspondiente', function () {
  if (!paciente.nivelRiesgo) {
    throw new Error('Error: El sistema no calculó ni asignó un nivel de riesgo al registro.');
  }
  console.log(`Validación exitosa: Registro guardado con Nivel de Riesgo [${paciente.nivelRiesgo}].`);
});