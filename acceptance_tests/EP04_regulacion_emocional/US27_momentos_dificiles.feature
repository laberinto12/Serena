Feature: EP04 Regulación Emocional

  Scenario: US27 Visualizar la lista de momentos difíciles
    Given el paciente tiene al menos un evento de alto malestar registrado
    When abre "Revisar mis momentos difíciles"
    Then la app muestra una lista con los eventos ordenados por fecha

  Scenario: US27 Completar la revisión guiada de un momento difícil
    Given el paciente selecciona un evento de la lista de momentos difíciles
    When responde las preguntas guiadas (qué pasó antes, qué sentí, qué hice) y toca "Guardar"
    Then las respuestas quedan guardadas asociadas a ese evento
    And están disponibles para revisarlas con su terapeuta