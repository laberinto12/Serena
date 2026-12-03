Feature: EP03 Alertas y Riesgo

  Scenario: US19 Episodio de pánico registrado con síntomas y pensamientos
    Given el paciente abre "Ataque de pánico"
    When selecciona síntomas (p. ej. latidos acelerados, sensación de muerte) y escribe una descripción y guarda
    Then el sistema registra el episodio con fecha, duración y síntomas seleccionados