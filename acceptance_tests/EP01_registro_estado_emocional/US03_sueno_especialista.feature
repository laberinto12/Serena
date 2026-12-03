Feature: EP01 Registro de Estado Emocional

  Scenario: US03 Ver calidad de sueño registrada por el paciente
    Given el paciente ha registrado su sueño por al menos 3 días
    When el especialista abre el perfil del paciente y selecciona "Sueño"
    Then la app muestra una vista con horas dormidas y calidad por día
    And muestra un resumen gráfico del período seleccionado

  Scenario: US03 Datos insuficientes para mostrar resumen
    Given el paciente tiene menos de 3 días de sueño registrados
    When el especialista selecciona "Sueño"
    Then la app muestra un mensaje indicando que aún no hay datos suficientes para mostrar el resumen