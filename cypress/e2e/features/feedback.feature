Feature: Envío de feedback a Zero Bank
  Como visitante
  Quiero enviar un mensaje de feedback
  Para que atención al cliente pueda revisar mis comentarios

  @feedback @smoke @regression
  Scenario: Enviar correctamente el formulario de feedback
    Given que el usuario abre la página principal de Zero Bank
    When accede al formulario de feedback
    And completa todos los campos del feedback con datos de prueba
    And envía el feedback
    Then debe visualizar la confirmación real del feedback
