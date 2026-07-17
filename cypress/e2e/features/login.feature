Feature: Log in to Zero Bank
  As a registered customer
  I want to log in with valid credentials
  So that I can access my account summary

  @login @smoke @regression
  Scenario: Log in successfully
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    And debe visualizar su nombre de usuario en la sesión
