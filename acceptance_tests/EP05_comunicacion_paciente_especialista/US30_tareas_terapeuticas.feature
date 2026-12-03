Feature: EP05 Comunicación Paciente-Especialista

  Scenario: US30 Tarea terapéutica creada y visible en la lista de actividades del paciente
    Given el terapeuta abre el perfil del paciente
    When crea una tarea con título, descripción y fecha sugerida y la guarda
    Then la tarea aparece en la lista de actividades del paciente
    