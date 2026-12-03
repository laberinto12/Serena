Feature: EP06 Gestión de Cuentas y Perfiles

  Scenario: US36 Indicadores del paciente actualizados según la configuración del terapeuta
    Given el terapeuta abre "Indicadores del paciente"
    When activa o desactiva opciones (ánimo, sueño, ansiedad, etc.) y guarda
    Then el formulario de registro del paciente se actualiza con esos campos