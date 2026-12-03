Feature: EP07 Apoyo con IA

  Scenario: US40 Sugerencias de IA sobre tendencias clínicas sin emitir diagnósticos
    Given existen al menos 7 días de registros del paciente
    When el terapeuta abre "Análisis de IA"
    Then el sistema muestra observaciones sobre tendencias emocionales
    And aclara que son sugerencias de apoyo y no diagnósticos