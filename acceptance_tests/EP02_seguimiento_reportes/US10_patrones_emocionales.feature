Feature: EP02 Seguimiento y Reportes

  Scenario: US10 Visualización de patrones emocionales por paciente
    Given el terapeuta abre el perfil de un paciente
    When selecciona "Patrones emocionales"
    Then el sistema muestra gráficos de evolución de ánimo, ansiedad y sueño en períodos configurables