Feature: EP09 Accesibilidad y Usabilidad

  Scenario: US46 Mensajes sin tecnicismos y con ayuda contextual
    Given el usuario navega por las pantallas principales
    When lee títulos y mensajes
    Then no encuentra tecnicismos sin explicación
    And los conceptos clínicos incluyen ayuda contextual