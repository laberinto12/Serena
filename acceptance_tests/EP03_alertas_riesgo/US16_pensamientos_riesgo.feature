Feature: EP03 Alertas y Riesgo

  Scenario: US16 Registro de pensamientos de riesgo suicida con nivel de intensidad
    Given el paciente abre "Registro de crisis"
    When marca "pensamientos de suicidio" y selecciona intensidad (idea, plan, intento)
    Then el sistema guarda el registro
    And marca el nivel de riesgo correspondiente