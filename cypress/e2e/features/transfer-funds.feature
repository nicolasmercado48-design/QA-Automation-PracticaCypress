# language: en
Feature: Transferencia de fondos en Zero Bank
  Como cliente autenticado
  Quiero transferir dinero entre mis cuentas
  Para gestionar mis fondos mediante la banca en línea

  @transfer @smoke @regression
  Scenario: Transferir fondos correctamente entre cuentas diferentes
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
  Scenario: Rechazar una transferencia sin importe
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede a la sección de transferencia de fondos
    And selecciona cuentas de origen y destino diferentes
    And deja vacío el importe de la transferencia
    And continúa con la transferencia
    Then la validación requerida debe impedir continuar la transferencia

  # Defecto conocido: Zero Bank permite que importes inválidos lleguen al paso de verificación.
  @transfer @regression @knownBug
  Scenario: Permitir que una transferencia con importe cero llegue a la verificación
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
  Scenario: Permitir que una transferencia con importe negativo llegue a la verificación
    Given que el usuario abre la página principal de Zero Bank
    And accede al formulario de inicio de sesión
    When inicia sesión con credenciales válidas
    Then debe acceder al resumen de cuentas
    When accede a la sección de transferencia de fondos
    And selecciona cuentas de origen y destino diferentes
    And ingresa el importe "-10" en la transferencia
    And continúa con la transferencia
    Then la aplicación permite verificar la transferencia con importe "-10"
