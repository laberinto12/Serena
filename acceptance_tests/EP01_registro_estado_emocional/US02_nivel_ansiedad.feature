Feature: EP01 Registro de Estado Emocional

  Scenario: US02 Selección del nivel de ansiedad
    Given el paciente está en el formulario de registro diario
    When elige un valor del 1 al 10 en "Nivel de ansiedad" y guarda
    Then el sistema almacena el valor con fecha
    And lo incluye en los gráficos de evolución