Feature: EP04 Regulación Emocional

  Scenario: US23 Plan de emergencia con tips favoritos disponible en acceso rápido
    Given el paciente accede a "Plan de emergencia"
    When agrega, ordena o elimina tips y guarda
    Then la lista queda disponible en una pantalla de acceso rápido

  Scenario: US23 Acceso rápido al plan de emergencia desde la pantalla bloqueada
    Given el paciente ha activado el widget de emergencia
    When la pantalla está bloqueada
    Then puede abrir directamente el plan de emergencia con uno o dos toques