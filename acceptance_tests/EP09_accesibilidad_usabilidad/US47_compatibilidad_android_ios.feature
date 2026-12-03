Feature: EP09 Accesibilidad y Usabilidad

  Scenario: US47 Funcionamiento correcto en Android e iOS
    Given el usuario instala la app en un dispositivo Android o iOS soportado
    When recorre las funciones principales
    Then todas las pantallas cargan sin errores
    And las acciones responden en pocos segundos