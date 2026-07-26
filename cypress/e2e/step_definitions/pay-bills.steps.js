import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { payBillsPage } from "../pages/PayBillsPage.js";

const validPayment = {
  payee: "sprint",
  account: "1",
  amount: "1.25",
  date: "2026-07-27",
  description: "Pago de prueba automatizado",
};

When("accede al pago de beneficiarios guardados", () => {
  payBillsPage.openSavedPayee();
});

When("completa todos los datos válidos del pago", () => {
  payBillsPage.fillPayment(validPayment);
});

When("completa el pago sin importe", () => {
  payBillsPage.fillPayment({ ...validPayment, amount: undefined });
});

When("completa el pago sin fecha", () => {
  payBillsPage.fillPayment({ ...validPayment, date: undefined });
});

When("completa el pago sin seleccionar un beneficiario", () => {
  payBillsPage.fillPayment({ ...validPayment, payee: null });
  payBillsPage.clearPayeeSelection();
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
