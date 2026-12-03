Feature: EP02 Seguimiento y Reportes

  Scenario: US11 Gráfico de calidad de sueño visualizado por período
    Given el paciente tiene al menos 7 días de sueño registrados
    When el terapeuta o el paciente selecciona "Gráfico de sueño" y elige un período
    Then el sistema muestra un gráfico con horas dormidas y calidad por día en ese período

  Scenario: US11 Datos insuficientes para el gráfico de sueño
    Given el paciente tiene menos de 7 días de sueño registrados
    When se intenta visualizar el gráfico de sueño
    Then el sistema muestra un mensaje indicando que aún no hay suficientes datos