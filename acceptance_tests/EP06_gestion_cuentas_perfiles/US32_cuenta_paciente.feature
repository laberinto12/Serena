Feature: EP06 Gestión de Cuentas y Perfiles

  Scenario: US32 Creación de cuenta de paciente y redirección al onboarding
    Given el usuario abre "Crear cuenta paciente"
    When ingresa sus datos básicos y una contraseña válida y acepta los términos
    Then el sistema crea la cuenta
    And lo dirige al onboarding inicial

  Scenario: US32 Intento de registro con contraseña insegura
    Given el usuario llena el formulario de creación de cuenta
    When ingresa una contraseña que no cumple los requisitos mínimos
    Then el sistema muestra un mensaje indicando qué requisito falta
    And no permite continuar