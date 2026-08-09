Feature: Pago de facturas en Zero Bank
  Como cliente autenticado
  Quiero pagar a beneficiarios guardados
  Para gestionar mis facturas en línea

  @payBills @smoke @regression
  Scenario: Pagar correctamente a un beneficiario guardado
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede al pago de beneficiarios guardados
    And completa todos los datos válidos del pago
    And envía el pago
    Then debe visualizar la confirmación real del pago

  @payBills @regression
  Scenario: Rechazar un pago a un beneficiario guardado sin importe
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede al pago de beneficiarios guardados
    And completa el pago sin importe
    And envía el pago
    Then la validación requerida debe impedir el pago sin importe

  @payBills @regression
  Scenario: Rechazar un pago a un beneficiario guardado sin fecha
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede al pago de beneficiarios guardados
    And completa el pago sin fecha
    And envía el pago
    Then la validación requerida debe impedir el pago sin fecha

  # Defecto conocido: Zero Bank informa un pago exitoso sin un beneficiario seleccionado.
  @payBills @regression @knownBug
  Scenario: Permitir un pago sin seleccionar un beneficiario
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede al pago de beneficiarios guardados
    And completa el pago sin seleccionar un beneficiario
    And envía el pago
    Then la aplicación informa que el pago sin beneficiario fue enviado
