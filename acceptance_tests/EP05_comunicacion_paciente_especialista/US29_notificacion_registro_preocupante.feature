Feature: EP05 Comunicación Paciente-Especialista

  Scenario: US29 Notificación al terapeuta por registro emocional preocupante
    Given el sistema detecta un registro con ánimo muy bajo o ansiedad muy alta según la configuración
    When se guarda ese registro
    Then el sistema genera una notificación en el panel del terapeuta