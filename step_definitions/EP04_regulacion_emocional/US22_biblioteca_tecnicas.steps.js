const { Given, When, Then } = require('@cucumber/cucumber');

let paciente = {};
let sistema = {};

Given('el paciente abre {string}', function (seccion) {
  // Inicializamos la navegación del paciente
  paciente = {
    seccionActiva: seccion,
    categoriaSeleccionada: null
  };

  // El sistema prepara el catálogo simulado de la biblioteca
  sistema = {
    tecnicasMostradas: [],
    baseDeDatosTecnicas: {
      respiración: [
        { nombre: 'Respiración Cuadrada', descripcion: 'Calma el sistema nervioso', pasos: ['Inhala en 4s', 'Retén en 4s', 'Exhala en 4s', 'Retén en 4s'] }
      ],
      grounding: [
        { nombre: 'Técnica 5-4-3-2-1', descripcion: 'Conecta con el presente', pasos: ['Mira 5 objetos', 'Toca 4 cosas', 'Escucha 3 sonidos', 'Huele 2 aromas', 'Saborea 1 cosa'] }
      ]
    }
  };
});

When('elige una categoría \\(respiración, grounding, etc.\\)', function () {
  // Simulamos que el paciente selecciona la categoría de 'respiración'
  paciente.categoriaSeleccionada = 'respiración';

  // El sistema reacciona filtrando el contenido para esa categoría
  const categoria = paciente.categoriaSeleccionada;
  sistema.tecnicasMostradas = sistema.baseDeDatosTecnicas[categoria] || [];
});

Then('el sistema muestra una lista de técnicas con descripción y pasos', function () {
  // Validamos que se hayan recuperado elementos de la biblioteca
  if (sistema.tecnicasMostradas.length === 0) {
    throw new Error(`Error: No se encontraron técnicas para la categoría seleccionada (${paciente.categoriaSeleccionada}).`);
  }

  // Verificamos rigurosamente que cada técnica contenga los campos exigidos por el Then
  sistema.tecnicasMostradas.forEach(tecnica => {
    if (!tecnica.nombre) throw new Error('Error en biblioteca: La técnica no tiene nombre.');
    if (!tecnica.descripcion) throw new Error('Error en biblioteca: La técnica no incluye una descripción.');
    if (!tecnica.pasos || tecnica.pasos.length === 0) {
      throw new Error(`Error en biblioteca: A la técnica [${tecnica.nombre}] le faltan los pasos de ejecución.`);
    }
  });

  console.log(`Validación exitosa: Se listaron ${sistema.tecnicasMostradas.length} técnicas con descripción y pasos detallados.`);
});