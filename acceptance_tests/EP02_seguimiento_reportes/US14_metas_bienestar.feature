Feature: EP02 Seguimiento y Reportes

  Scenario: US14 Visualización del progreso en metas de bienestar
    Given el paciente tiene metas de bienestar configuradas
    When abre "Mis metas"
    Then el sistema muestra el porcentaje de avance de cada meta
    And muestra una comparativa con el período anterior

  Scenario: US14 Sin metas configuradas
    Given el paciente no tiene metas de bienestar configuradas
    When abre "Mis metas"
    Then el sistema muestra un mensaje invitándolo a crear su primera meta