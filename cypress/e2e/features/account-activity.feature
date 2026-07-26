Feature: Review account activity in Zero Bank
  As an authenticated customer
  I want to review and filter account transactions
  So that I can understand my account activity

  @accountActivity @regression
  Scenario: Review the activity of an available account
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede a la actividad de la cuenta
    And selecciona una cuenta disponible
    Then debe visualizar la tabla de movimientos de la cuenta

  @accountActivity @regression
  Scenario: Filter account movements by transaction type
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede a la actividad de la cuenta
    And selecciona una cuenta disponible
    And accede a la búsqueda de transacciones
    And filtra los movimientos por tipo depósito
    Then debe visualizar el resultado observable del filtro
