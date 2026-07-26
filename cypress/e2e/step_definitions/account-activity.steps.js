import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { accountActivityPage } from "../pages/AccountActivityPage.js";

When("accede a la actividad de la cuenta", () => {
  accountActivityPage.open();
});

When("selecciona una cuenta disponible", () => {
  accountActivityPage.selectAccount("1");
});

Then("debe visualizar la tabla de movimientos de la cuenta", () => {
  accountActivityPage.assertTransactionsAreVisible();
});

When("accede a la búsqueda de transacciones", () => {
  accountActivityPage.openFindTransactions();
});

When("filtra los movimientos por tipo depósito", () => {
  accountActivityPage.filterByType("DEPOSIT");
});

Then("debe visualizar el resultado observable del filtro", () => {
  accountActivityPage.assertFilteredResultsAreDisplayed();
});
