Feature: EP01 Registro de Estado Emocional

  Scenario: US07 Registro de síntomas físicos asociados a la emoción
    Given el paciente está en el formulario de registro diario
    And selecciona "Síntomas físicos"
    When escribe los síntomas que está sintiendo (p. ej. latidos acelerados, sudoración) y toca "Guardar"
    Then el sistema almacena esos datos junto al registro emocional del día