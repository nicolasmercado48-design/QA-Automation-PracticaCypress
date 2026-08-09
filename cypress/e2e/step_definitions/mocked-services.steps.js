import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { payBillsPage } from "../pages/PayBillsPage.js";
import { accountActivityPage } from "../pages/AccountActivityPage.js";

When("accede a la compra de moneda extranjera", () => {
  payBillsPage.openPurchaseForeignCurrency();
});

When("configura una tasa de conversión simulada", () => {
  payBillsPage.mockConversionRate();
});

When("selecciona la moneda AUD", () => {
  payBillsPage.selectCurrency("AUD");
});

When("espera la respuesta simulada de conversión", () => {
  payBillsPage.waitForConversionRateMock();
});

When("ingresa un importe válido en dólares", () => {
  payBillsPage.enterPurchaseAmountInDollars("10");
});

When("ejecuta el cálculo de conversión", () => {
  payBillsPage.calculateConversion();
});

Then("debe visualizar el tipo de cambio controlado en la interfaz", () => {
  payBillsPage.assertControlledConversionRate();
});

When("configura una respuesta simulada sin movimientos", () => {
  accountActivityPage.mockEmptyTransactions();
});

When("selecciona una cuenta válida para la respuesta simulada", () => {
  accountActivityPage.selectAccount("2");
});

When("espera la respuesta simulada de movimientos", () => {
  accountActivityPage.waitForEmptyTransactionsMock();
});

Then("debe visualizar una tabla sin filas de movimientos", () => {
  accountActivityPage.assertEmptyTransactionsTable();
});
