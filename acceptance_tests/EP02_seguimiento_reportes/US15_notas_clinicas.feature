Feature: EP02 Seguimiento y Reportes

  Scenario: US15 Nota clínica creada y guardada por el terapeuta
    Given el terapeuta está en el perfil del paciente
    When abre "Notas clínicas", escribe una nota y pulsa "Guardar"
    Then la nota queda almacenada con fecha y hora
    And es visible solo para el terapeuta

  Scenario: US15 Nota clínica no visible para el paciente
    Given el terapeuta ha guardado una nota clínica
    When el paciente accede a su perfil o historial
    Then la nota clínica no aparece en ninguna sección visible para el paciente