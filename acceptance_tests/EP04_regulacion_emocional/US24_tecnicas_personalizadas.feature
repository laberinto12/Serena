Feature: EP04 Regulación Emocional

  Scenario: US24 Técnicas personalizadas visibles para el paciente
    Given el terapeuta abre el perfil del paciente
    When selecciona técnicas de la biblioteca o añade una propia y las marca como "recomendadas"
    Then esas técnicas aparecen destacadas en la app del paciente
    