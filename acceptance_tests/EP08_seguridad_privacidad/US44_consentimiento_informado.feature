Feature: EP08 Seguridad y Privacidad

  Scenario: US44 Aceptación obligatoria del consentimiento informado antes de continuar
    Given el usuario está creando una cuenta
    When llega a la pantalla de términos y condiciones
    Then debe marcar una casilla de aceptación antes de poder continuar