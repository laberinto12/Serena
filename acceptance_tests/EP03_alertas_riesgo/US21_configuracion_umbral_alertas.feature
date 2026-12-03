Feature: EP03 Alertas y Riesgo

  Scenario: US21 Umbrales de alerta configurados para un paciente
    Given el terapeuta abre "Configuración de alertas" de un paciente
    When activa o desactiva tipos de alerta y ajusta los umbrales
    Then el sistema guarda esos parámetros
    And los usa en la detección futura de alertas