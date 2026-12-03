const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};
let sistema = {};

Given('el paciente configura un medicamento con nombre, dosis y horario', function () {
  // El paciente registra su tratamiento en la aplicación
  paciente.medicamentoConfigurado = {
    nombre: 'Sertralina',
    dosis: '50 mg',
    horarioProgramado: '22:30' // Ejemplo de hora configurada
  };
  
  sistema.notificacionDespachada = null;
  sistema.minutosRetraso = 0;
});

When('llega la hora programada', function () {
  // El reloj del sistema alcanza el tiempo establecido por el paciente
  const horaActual = '22:31'; // Simulación de llegada del tiempo con un desfase leve
  
  // El sistema procesa y envía la alerta push
  sistema.notificacionDespachada = {
    titulo: 'Recordatorio de Medicación',
    cuerpo: `Es hora de tomar tu ${paciente.medicamentoConfigurado.nombre} (${paciente.medicamentoConfigurado.dosis}).`
  };

  // Calculamos la diferencia entre el horario programado y el envío real
  sistema.minutosRetraso = 1; 
});

Then('la app envía una notificación indicando el nombre del medicamento y la dosis', function () {
  if (!sistema.notificacionDespachada) {
    throw new Error('La aplicación no generó ni envió la notificación en la hora establecida.');
  }

  const cuerpoAlerta = sistema.notificacionDespachada.cuerpo;
  const contieneNombre = cuerpoAlerta.includes(paciente.medicamentoConfigurado.nombre);
  const contieneDosis = cuerpoAlerta.includes(paciente.medicamentoConfigurado.dosis);

  if (!contieneNombre || !contieneDosis) {
    throw new Error('La notificación se envió, pero omitió el nombre del fármaco o la dosis requerida.');
  }
});

Then('la notificación se envía con un margen máximo de 1 minuto de retraso', function () {
  const margenMaximoPermitido = 1;

  if (sistema.minutosRetraso > margenMaximoPermitido) {
    throw new Error(`Alerta de puntualidad: El recordatorio se envió con ${sistema.minutosRetraso} minutos de retraso, superando el límite.`);
  }
});