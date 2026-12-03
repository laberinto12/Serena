Feature: EP05 Comunicación Paciente-Especialista

  Scenario: US31 Visualización del estado y fecha de cumplimiento de tareas del paciente
    Given el paciente marca tareas como "completadas"
    When el terapeuta abre "Tareas del paciente"
    Then ve el estado (pendiente / completada / no realizada) y las fechas de cumplimiento de cada tarea
    