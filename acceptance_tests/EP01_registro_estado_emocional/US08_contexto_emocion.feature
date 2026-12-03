Feature: EP01 Registro de Estado Emocional

  Scenario: US08 Registro del contexto de la emoción
    Given el paciente está registrando su emoción
    When selecciona uno o más ámbitos en "Contexto" (trabajo, estudios, familia, pareja) y guarda
    Then el sistema almacena el contexto junto al registro emocional del día