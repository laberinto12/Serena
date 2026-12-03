Feature: EP03 Alertas y Riesgo

  Scenario: US17 Alerta inmediata al terapeuta por riesgo suicida
    Given un paciente guarda un registro con riesgo suicida
    When el sistema procesa ese evento
    Then envía una notificación push al terapeuta
    And la notificación incluye el nombre del paciente, nivel de riesgo, fecha y hora