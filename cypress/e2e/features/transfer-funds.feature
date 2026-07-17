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
