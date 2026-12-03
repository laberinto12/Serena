Feature: EP03 Alertas y Riesgo

  Scenario: US20 Notificación al terapeuta por ataque de pánico
    Given el paciente guarda un registro de ataque de pánico
    When el sistema procesa el evento
    Then envía una notificación al terapeuta con el resumen del episodio