Feature: EP06 Gestión de Cuentas y Perfiles

  Scenario: US34 Vinculación del paciente con su terapeuta mediante solicitud aceptada
    Given el paciente abre "Vincular terapeuta"
    When ingresa el código o correo del terapeuta y confirma
    Then el sistema envía una solicitud al terapeuta
    And al ser aceptada ambos quedan vinculados

  Scenario: US34 Código de terapeuta no encontrado
    Given el paciente ingresa un código que no corresponde a ningún terapeuta registrado
    When confirma la solicitud
    Then el sistema muestra un mensaje de error
    And no realiza la vinculación