Feature: EP09 Accesibilidad y Usabilidad

  Scenario: US49 Tipografía y animaciones calmantes
    Given el paciente navega por las pantallas principales
    When observa los textos y las transiciones
    Then el tamaño mínimo de fuente es 14sp
    And las transiciones entre pantallas duran entre 200ms y 600ms
    And no hay animaciones con destellos o movimientos bruscos