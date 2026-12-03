Feature: EP02 Seguimiento y Reportes

  Scenario: US09 Visualización de línea de tiempo emocional
    Given el paciente tiene al menos un registro previo
    And accede a "Historial"
    When selecciona un rango de fechas
    Then el sistema muestra una línea de tiempo con los registros emocionales

  Scenario: US09 Ver detalle de un día
    Given el paciente está en la línea de tiempo
    When toca un registro
    Then puede ver el detalle de ese día