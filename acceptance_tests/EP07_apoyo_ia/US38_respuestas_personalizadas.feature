Feature: EP07 Apoyo con IA

  Scenario: US38 Respuesta de la IA personalizada al contenido del mensaje
    Given el paciente envía un mensaje describiendo una situación específica
    When la IA responde
    Then la respuesta hace referencia explícita a al menos un elemento del mensaje del paciente
    And no usa frases genéricas predefinidas de forma aislada como única respuesta