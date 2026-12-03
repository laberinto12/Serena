Feature: EP01 Registro de Estado Emocional

  Scenario: US01 Registro y almacenamiento del estado emocional
    Given el paciente inició sesión
    And no ha registrado su emoción hoy
    When abre la app y selecciona su emoción dentro de una escala
    Then el sistema guarda el registro con fecha y hora
    And muestra el registro en el historial

  Scenario: US01 El paciente ya registró su emoción hoy
    Given el paciente ya completó el registro del día
    When vuelve a abrir la app
    Then no aparece la pregunta diaria
    And ve directamente su registro guardado