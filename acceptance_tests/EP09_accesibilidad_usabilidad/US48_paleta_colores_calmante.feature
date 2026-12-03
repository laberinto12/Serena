Feature: EP09 Accesibilidad y Usabilidad

  Scenario: US48 Paleta de colores calmante aplicada
    Given el diseñador aplica la paleta de colores aprobada de tonos pastel o baja saturación
    When el paciente navega por las 5 pantallas principales
    Then no hay fondos de color rojo puro
    And no hay fondos de color naranja intenso
    And no hay combinaciones de alto contraste agresivo