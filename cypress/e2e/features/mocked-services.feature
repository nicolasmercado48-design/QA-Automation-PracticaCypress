Feature: Respuestas simuladas en Zero Bank
  Como cliente autenticado
  Quiero controlar respuestas de servicios desde la automatización
  Para validar el comportamiento de la interfaz en condiciones específicas

  @mock @regression
  Scenario: Mostrar un tipo de cambio controlado mediante un servicio simulado
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede a la compra de moneda extranjera
    And configura una tasa de conversión simulada
    And selecciona la moneda AUD
    And espera la respuesta simulada de conversión
    And ingresa un importe válido en dólares
    When ejecuta el cálculo de conversión
    Then debe visualizar el tipo de cambio controlado en la interfaz

  @mock @regression
  Scenario: Mostrar una cuenta sin movimientos mediante un servicio simulado
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede a la actividad de la cuenta
    And configura una respuesta simulada sin movimientos
    And selecciona una cuenta válida para la respuesta simulada
    And espera la respuesta simulada de movimientos
    Then debe visualizar una tabla sin filas de movimientos
