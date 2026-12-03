Feature: EP01 Registro de Estado Emocional

  Scenario: US04 Registro de calidad de sueño en el formulario diario
    Given el paciente está en el formulario de registro diario
    When ingresa horas dormidas y selecciona calidad "buena", "regular" o "mala" y guarda
    Then el sistema almacena los datos de sueño con fecha