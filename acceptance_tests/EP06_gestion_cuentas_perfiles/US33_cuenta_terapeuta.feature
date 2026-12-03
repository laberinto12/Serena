Feature: EP06 Gestión de Cuentas y Perfiles

  Scenario: US33 Creación de cuenta de terapeuta marcada como profesional de salud
    Given el usuario abre "Crear cuenta terapeuta"
    When llena sus datos y adjunta o declara su credencial profesional y envía
    Then la cuenta se crea
    And queda marcada como "profesional de salud"