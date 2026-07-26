Feature: Pay bills in Zero Bank
  As an authenticated customer
  I want to pay saved beneficiaries
  So that I can manage my bills online

  @payBills @smoke @regression
  Scenario: Pay a saved beneficiary successfully
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede al pago de beneficiarios guardados
    And completa todos los datos válidos del pago
    And envía el pago
    Then debe visualizar la confirmación real del pago

  @payBills @regression
  Scenario: Reject a saved beneficiary payment without an amount
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede al pago de beneficiarios guardados
    And completa el pago sin importe
    And envía el pago
    Then la validación requerida debe impedir el pago sin importe

  @payBills @regression
  Scenario: Reject a saved beneficiary payment without a date
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede al pago de beneficiarios guardados
    And completa el pago sin fecha
    And envía el pago
    Then la validación requerida debe impedir el pago sin fecha

  # Known bug: Zero Bank reports a successful payment without a selected payee.
  @payBills @regression @knownBug
  Scenario: Allow a payment without selecting a beneficiary
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede al pago de beneficiarios guardados
    And completa el pago sin seleccionar un beneficiario
    And envía el pago
    Then la aplicación informa que el pago sin beneficiario fue enviado
