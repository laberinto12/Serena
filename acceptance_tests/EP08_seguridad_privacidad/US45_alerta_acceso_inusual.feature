Feature: EP08 Seguridad y Privacidad

  Scenario: US45 Alerta por inicio de sesión desde dispositivo o ubicación inusual
    Given el paciente tiene una cuenta activa
    When se registra un inicio de sesión desde un dispositivo nuevo o una ubicación poco frecuente
    Then el sistema envía una notificación al paciente
    And la notificación indica el dispositivo, la ubicación aproximada y la hora del acceso