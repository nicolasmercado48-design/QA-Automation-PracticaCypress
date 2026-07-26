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

  @login @regression
  Scenario: Reject login with an incorrect password
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con un usuario válido y una contraseña incorrecta
    Then el acceso debe ser rechazado con el mensaje real de credenciales incorrectas

  @login @regression
  Scenario: Reject login with an incorrect username
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con un usuario inexistente y una contraseña de prueba
    Then el acceso debe ser rechazado con el mensaje real de credenciales incorrectas

  @login @regression
  Scenario: Reject login with empty username and password
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When intenta iniciar sesión sin completar las credenciales
    Then el acceso debe ser rechazado con el mensaje real de credenciales incorrectas
