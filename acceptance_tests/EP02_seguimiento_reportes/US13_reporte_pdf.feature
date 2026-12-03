Feature: EP02 Seguimiento y Reportes

  Scenario: US13 Generación de PDF de registros
    Given el terapeuta está en el perfil del paciente
    When selecciona "Exportar reporte", elige un rango de fechas y confirma
    Then el sistema genera un PDF con los registros de ánimo y ansiedad del período
    And descarga el archivo