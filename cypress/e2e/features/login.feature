Feature: Inicio de sesión en Zero Bank
  Como cliente registrado
  Quiero iniciar sesión con credenciales válidas
  Para acceder al resumen de mis cuentas

  @login @smoke @regression
  Scenario: Iniciar sesión correctamente
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    And debe visualizar su nombre de usuario en la sesión

  @login @regression
  Scenario: Rechazar el inicio de sesión con contraseña incorrecta
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con un usuario válido y una contraseña incorrecta
    Then el acceso debe ser rechazado con el mensaje real de credenciales incorrectas

  @login @regression
  Scenario: Rechazar el inicio de sesión con usuario incorrecto
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con un usuario inexistente y una contraseña de prueba
    Then el acceso debe ser rechazado con el mensaje real de credenciales incorrectas

  @login @regression
  Scenario: Rechazar el inicio de sesión con usuario y contraseña vacíos
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When intenta iniciar sesión sin completar las credenciales
    Then el acceso debe ser rechazado con el mensaje real de credenciales incorrectas
