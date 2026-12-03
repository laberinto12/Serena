Feature: EP07 Apoyo con IA

  Scenario: US41 Recorrido guiado con pasos sencillos y ejemplos clínicos
    Given el terapeuta abre "Modo guía"
    When inicia el recorrido
    Then la app muestra pasos sencillos con ejemplos clínicos
    And permite repetir el tutorial cuando lo necesite