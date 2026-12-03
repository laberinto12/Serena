Feature: EP08 Seguridad y Privacidad

  Scenario: US43 Bloqueo de contraseña insegura con mensaje de ayuda
    Given el usuario está creando o cambiando su contraseña
    When ingresa una clave que no cumple los requisitos mínimos
    Then la app muestra un mensaje indicando qué requisito falta
    And no permite guardar hasta cumplir los requisitos