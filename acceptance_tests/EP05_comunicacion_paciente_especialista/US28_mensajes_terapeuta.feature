Feature: EP05 Comunicación Paciente-Especialista

  Scenario: US28 Envío exitoso de mensaje breve al terapeuta
    Given el paciente abre "Mensajes"
    When escribe un texto y pulsa "Enviar"
    Then el mensaje se guarda
    And el terapeuta recibe una notificación en su panel