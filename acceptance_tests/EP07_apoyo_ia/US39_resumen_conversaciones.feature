Feature: EP07 Apoyo con IA

  Scenario: US39 Resumen de temas de conversación con la IA seleccionables para compartir
    Given el paciente ha usado el chat de IA
    When abre "Resumen de conversaciones"
    Then ve una lista de temas principales con fecha
    And puede elegir cuáles compartir con su terapeuta
    