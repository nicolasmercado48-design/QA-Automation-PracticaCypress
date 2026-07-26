Feature: Send feedback to Zero Bank
  As a visitor
  I want to send a feedback message
  So that customer service can review my comments

  @feedback @smoke @regression
  Scenario: Send the feedback form successfully
    Given que el usuario abre la página principal de Zero Bank
    When accede al formulario de feedback
    And completa todos los campos del feedback con datos de prueba
    And envía el feedback
    Then debe visualizar la confirmación real del feedback
