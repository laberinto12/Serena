Feature: EP07 Apoyo con IA

  Scenario: US37 Respuesta del chat de IA en menos de 5 segundos
    Given el paciente abre "Chat de apoyo"
    When envía un mensaje de texto
    Then recibe una respuesta en menos de 5 segundos
    And la respuesta hace referencia al contenido de su mensaje

  Scenario: US37 Chat disponible 24/7
    Given el paciente abre "Chat de apoyo" en cualquier horario
    When envía un mensaje
    Then recibe una respuesta sin importar la hora
    