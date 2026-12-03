Feature: EP01 Registro de Estado Emocional

  Scenario: US06 Registro de nota de voz
    Given el paciente toca el ícono de micrófono en el registro diario
    When graba un audio y confirma "Guardar nota de voz"
    Then el archivo se almacena asociado a la fecha
    And puede reproducirse desde el historial