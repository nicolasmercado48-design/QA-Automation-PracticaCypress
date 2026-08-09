Feature: Servicios de Pay Bills en Zero Bank
  Como cliente autenticado
  Quiero consultar los servicios reales de Pay Bills
  Para validar sus respuestas de forma directa

  @service @regression
  Scenario: Consultar correctamente los detalles de un beneficiario
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When consulta los detalles del beneficiario Sprint mediante el servicio
    Then debe recibir correctamente los detalles del beneficiario

  @service @regression
  Scenario: Consultar correctamente la tasa de conversión de una moneda
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When consulta la tasa de conversión de AUD mediante el servicio
    Then debe recibir correctamente la tasa de conversión
