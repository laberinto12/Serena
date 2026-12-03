Feature: EP02 Seguimiento y Reportes

  Scenario: US12 Resumen previo visible en panel del terapeuta
    Given hay una sesión registrada en la app
    And faltan 24 horas o menos para la sesión
    When el sistema procesa el evento de proximidad de cita
    Then genera un resumen con emociones, niveles de ansiedad y eventos clave de los últimos 7 días
    And lo muestra en el panel del terapeuta

  Scenario: US12 Sin citas próximas registradas
    Given no hay ninguna sesión registrada próxima para ese paciente
    When el terapeuta revisa el panel
    Then no se muestra ningún resumen automático
    And aparece un mensaje indicando que no hay citas próximas