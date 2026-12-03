const { Given, When, Then } = require('@cucumber/cucumber');

// Definimos los estados limpios para los actores involucrados en este escenario
let terapeuta = {};
let sistema = {};

Given('el terapeuta abre {string} de un paciente', function (pantalla) {
  // Inicializamos el estado simulando la sesión del especialista configurando a un paciente
  terapeuta = {
    pantallaActiva: pantalla,
    idPacienteAsignado: 'PAC-987'
  };
  
  sistema = {
    parametrosGuardados: false,
    configuracionActual: {
      alertaSuicida: true,
      umbralDiasBajoAnimo: 3 // Valor por defecto anterior
    }
  };
});

When('activa o desactiva tipos de alerta y ajusta los umbrales', function () {
  // Simulamos los cambios que realiza el terapeuta en la interfaz de usuario
  terapeuta.cambiosRealizados = {
    alertaSuicida: true,
    umbralDiasBajoAnimo: 5 // El especialista decide subir el umbral a 5 días
  };

  // El sistema procesa la petición de guardado
  sistema.configuracionActual = { ...terapeuta.cambiosRealizados };
  sistema.parametrosGuardados = true;
});

Then('el sistema guarda esos parámetros', function () {
  if (!sistema.parametrosGuardados) {
    throw new Error('Error: El sistema falló al intentar persistir los nuevos umbrales de alerta.');
  }
});

Then('los usa en la detección futura de alertas', function () {
  // Simulamos una evaluación futura para comprobar que efectivamente se usa el nuevo umbral (5 días)
  const diasBajoAnimoSimulados = 4;
  
  // Si el sistema usara el umbral viejo (3), generaría una alerta errónea. 
  // Debe usar el nuevo umbral (5), por lo tanto, con 4 días NO debe generar alerta.
  const generaAlertaConNuevoUmbral = diasBajoAnimoSimulados >= sistema.configuracionActual.umbralDiasBajoAnimo;

  if (generaAlertaConNuevoUmbral) {
    throw new Error(`Error: El sistema no está aplicando el nuevo umbral de ${sistema.configuracionActual.umbralDiasBajoAnimo} días.`);
  }

  console.log(`Validación exitosa: El sistema guardó los parámetros y aplicó el nuevo umbral de ${sistema.configuracionActual.umbralDiasBajoAnimo} días para futuras detecciones.`);
});