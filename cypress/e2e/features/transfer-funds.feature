# language: en
Feature: Transfer funds in Zero Bank
  As an authenticated customer
  I want to transfer money between my accounts
  So that I can manage my funds through online banking

  @transfer @smoke @regression
  Scenario: Transfer funds successfully between different accounts
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede a la sección de transferencia de fondos
    And selecciona cuentas de origen y destino diferentes
    And ingresa el monto y la descripción de la transferencia
    And continúa con la transferencia
    Then debe visualizar la pantalla de verificación de la transferencia
    When confirma la transferencia
    Then debe visualizar que la transferencia fue completada correctamente

  @transfer @regression
  Scenario: Reject a transfer without an amount
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede a la sección de transferencia de fondos
    And selecciona cuentas de origen y destino diferentes
    And deja vacío el importe de la transferencia
    And continúa con la transferencia
    Then la validación requerida debe impedir continuar la transferencia

  # Known bug: Zero Bank allows invalid amounts to reach the verification step.
  @transfer @regression @knownBug
  Scenario: Allow a transfer with an amount equal to zero to reach verification
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede a la sección de transferencia de fondos
    And selecciona cuentas de origen y destino diferentes
    And ingresa el importe "0" en la transferencia
    And continúa con la transferencia
    Then la aplicación permite verificar la transferencia con importe "0"

  @transfer @regression @knownBug
  Scenario: Allow a transfer with a negative amount to reach verification
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede a la sección de transferencia de fondos
    And selecciona cuentas de origen y destino diferentes
    And ingresa el importe "-10" en la transferencia
    And continúa con la transferencia
    Then la aplicación permite verificar la transferencia con importe "-10"
