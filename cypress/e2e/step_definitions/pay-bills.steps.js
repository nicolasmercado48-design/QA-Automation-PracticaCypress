import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { payBillsPage } from "../pages/PayBillsPage.js";

When("accede al pago de beneficiarios guardados", () => {
  payBillsPage.openSavedPayee();
});

When("completa todos los datos válidos del pago", () => {
  cy.fixture("paymentData").then(({ validPayment }) => {
    payBillsPage.fillPayment(validPayment);
  });
});

When("completa el pago sin importe", () => {
  cy.fixture("paymentData").then(({ validPayment }) => {
    payBillsPage.fillPayment({ ...validPayment, amount: undefined });
  });
});

When("completa el pago sin fecha", () => {
  cy.fixture("paymentData").then(({ validPayment }) => {
    payBillsPage.fillPayment({ ...validPayment, date: undefined });
  });
});

When("completa el pago sin seleccionar un beneficiario", () => {
  cy.fixture("paymentData").then(({ validPayment }) => {
    payBillsPage.fillPayment({ ...validPayment, payee: null });
    payBillsPage.clearPayeeSelection();
  });
});

When("envía el pago", () => {
  payBillsPage.submitPayment();
});

Then("debe visualizar la confirmación real del pago", () => {
  payBillsPage.assertPaymentWasSuccessful();
});

Then("la validación requerida debe impedir el pago sin importe", () => {
  payBillsPage.assertAmountIsRequired();
});

Then("la validación requerida debe impedir el pago sin fecha", () => {
  payBillsPage.assertDateIsRequired();
});

Then("la aplicación informa que el pago sin beneficiario fue enviado", () => {
  payBillsPage.assertPaymentWithoutPayeeWasSubmitted();
});
