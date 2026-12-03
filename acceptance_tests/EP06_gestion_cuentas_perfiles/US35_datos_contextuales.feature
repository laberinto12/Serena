Feature: EP06 Gestión de Cuentas y Perfiles

  Scenario: US35 Datos contextuales del paciente guardados en su expediente clínico
    Given el terapeuta abre el perfil de un paciente
    When completa campos como edad, con quién vive, motivo de consulta y medicación y guarda
    Then esos datos quedan disponibles en el expediente clínico del paciente