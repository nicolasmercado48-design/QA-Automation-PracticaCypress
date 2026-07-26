import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { loginPage } from "../pages/LoginPage.js";

const getRequiredCypressEnv = (name) => {
  const value = Cypress.env(name);

  if (!value) {
    throw new Error(
      `Falta la variable CYPRESS_${name}. Configurala antes de ejecutar las pruebas.`,
    );
  }

  return String(value);
};

Given("que el usuario abre la página principal de Zero Bank", () => {
  loginPage.visitHome();
});

Given("accede al formulario de inicio de sesión", () => {
  loginPage.openLoginForm();
  loginPage.assertLoginFormIsVisible();
});

When("inicia sesión con credenciales válidas", () => {
  const username = getRequiredCypressEnv("ZERO_BANK_USERNAME");
  const password = getRequiredCypressEnv("ZERO_BANK_PASSWORD");

  loginPage.login(username, password);
});

When("inicia sesión con un usuario válido y una contraseña incorrecta", () => {
  const username = getRequiredCypressEnv("ZERO_BANK_USERNAME");

  loginPage.loginWithInvalidCredentials(username, "clave-incorrecta-de-prueba");
});

When("inicia sesión con un usuario inexistente y una contraseña de prueba", () => {
  loginPage.loginWithInvalidCredentials(
    "usuario-inexistente-e2e",
    "clave-de-prueba",
  );
});

When("intenta iniciar sesión sin completar las credenciales", () => {
  loginPage.submitEmptyLogin();
});

Then("debe acceder al resumen de cuentas", () => {
  loginPage.assertSuccessfulLogin();
});

Then("debe visualizar su nombre de usuario en la sesión", () => {
  const username = getRequiredCypressEnv("ZERO_BANK_USERNAME");

  loginPage.assertLoggedInUser(username);
});

Then("el acceso debe ser rechazado con el mensaje real de credenciales incorrectas", () => {
  loginPage.assertLoginWasRejected();
});
