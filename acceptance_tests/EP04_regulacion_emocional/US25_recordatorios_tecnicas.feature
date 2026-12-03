Feature: EP04 Regulación Emocional

  Scenario: US25 Recordatorio suave de técnica enviado a tiempo
    Given el paciente configura recordatorios en una técnica
    When llega la hora elegida
    Then el sistema envía una notificación discreta invitando a practicar
    And la frecuencia no supera la configurada

  Scenario: US25 No se envía notificación duplicada el mismo día
    Given el sistema ya envió un recordatorio para esa técnica hoy
    When llega la hora de un segundo recordatorio configurado
    Then no se envía una nueva notificación para ese día