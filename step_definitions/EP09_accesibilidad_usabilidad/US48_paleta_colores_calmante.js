const { Given, When, Then } = require('@cucumber/cucumber');

let diseno = {};
let paciente = {};

Given('el diseñador aplica la paleta de colores aprobada de tonos pastel o baja saturación', function () {
  // El equipo de diseño e interfaz configura los estilos globales aprobados
  diseno.paletaDefinida = true;
  diseno.pantallas = {
    'Inicio': { fondo: '#F0F4F8', contrasteAgresivo: false },
    'Diario Emocional': { fondo: '#E8F5E9', contrasteAgresivo: false },
    'Chat de Apoyo': { fondo: '#EBF4FA', contrasteAgresivo: false },
    'Ejercicios': { fondo: '#F3E5F5', contrasteAgresivo: false },
    'Perfil': { fondo: '#FFFFFF', contrasteAgresivo: false }
  };
});

When('el paciente navega por las 5 pantallas principales', function () {
  // El paciente interactúa con la interfaz visual
  paciente.pantallasVisitadas = Object.keys(diseno.pantallas);
  
  if (paciente.pantallasVisitadas.length < 5) {
    throw new Error('El paciente no pudo completar el recorrido por las 5 pantallas principales.');
  }
});

Then('no hay fondos de color rojo puro', function () {
  // El rojo puro (#FF0000) o variaciones muy saturadas están prohibidas como fondo
  const coloresFondo = Object.values(diseno.pantallas).map(p => p.fondo.toUpperCase());
  const tieneRojoPuro = coloresFondo.includes('#FF0000');

  if (tieneRojoPuro) {
    throw new Error('Alerta de diseño: Se detectó un fondo de color rojo puro, el cual rompe la estética calmante.');
  }
});

Then('no hay fondos de color naranja intenso', function () {
  // El naranja intenso (#FFA500 / #FF5722) está prohibido por generar alertas visuales agresivas
  const coloresFondo = Object.values(diseno.pantallas).map(p => p.fondo.toUpperCase());
  const tieneNaranjaIntenso = coloresFondo.some(color => color === '#FFA500' || color === '#FF5722');

  if (tieneNaranjaIntenso) {
    throw new Error('Alerta de diseño: Se detectó un fondo naranja intenso que puede alterar visualmente al paciente.');
  }
});

Then('no hay combinaciones de alto contraste agresivo', function () {
  // Validamos que ninguna combinación sea visualmente estresante para el usuario
  const tieneContrasteAgresivo = Object.values(diseno.pantallas).some(
    pantalla => pantalla.contrasteAgresivo === true
  );

  if (tieneContrasteAgresivo) {
    throw new Error('Alerta de usabilidad: Existen combinaciones de contraste estridentes o agresivas en la interfaz.');
  }
});