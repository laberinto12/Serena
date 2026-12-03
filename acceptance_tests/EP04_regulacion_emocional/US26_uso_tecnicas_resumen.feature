Feature: EP04 Regulación Emocional

  Scenario: US26 Uso de técnica registrada y visible para el terapeuta
    Given el paciente marca una técnica como "realizada"
    When el terapeuta abre "Uso de técnicas"
    Then ve un resumen del número de veces y las fechas en que el paciente la utilizó