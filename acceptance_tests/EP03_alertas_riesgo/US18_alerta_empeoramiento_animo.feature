Feature: EP03 Alertas y Riesgo

  Scenario: US18 Alerta por empeoramiento sostenido de ánimo
    Given el sistema analiza los registros de ánimo del paciente
    When detecta al menos 3 días consecutivos con ánimo por debajo del umbral configurado
    Then genera una alerta visible en el panel del especialista