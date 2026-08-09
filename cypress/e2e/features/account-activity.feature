Feature: Consulta de actividad de cuentas en Zero Bank
  Como cliente autenticado
  Quiero consultar y filtrar los movimientos de mis cuentas
  Para comprender la actividad de mis cuentas

  @accountActivity @regression
  Scenario: Consultar la actividad de una cuenta disponible
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede a la actividad de la cuenta
    And selecciona una cuenta disponible
    Then debe visualizar la tabla de movimientos de la cuenta

  @accountActivity @regression
  Scenario: Filtrar movimientos de una cuenta por tipo de transacción
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede a la actividad de la cuenta
    And selecciona una cuenta disponible
    And accede a la búsqueda de transacciones
    And filtra los movimientos por tipo depósito
    Then debe visualizar el resultado observable del filtro
