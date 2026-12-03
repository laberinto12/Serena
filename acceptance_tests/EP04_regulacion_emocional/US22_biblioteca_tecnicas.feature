Feature: EP04 Regulación Emocional

  Scenario: US22 Visualización de técnicas por categoría en la biblioteca
    Given el paciente abre "Técnicas de regulación"
    When elige una categoría (respiración, grounding, etc.)
    Then el sistema muestra una lista de técnicas con descripción y pasos