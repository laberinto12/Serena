Feature: EP01 Registro de Estado Emocional

  Scenario: US05 El paciente crea una nota de texto
    Given el paciente está en el registro diario
    When escribe una nota de texto y pulsa "Guardar"
    Then la nota queda asociada al registro de ese día
    And es visible en su historial