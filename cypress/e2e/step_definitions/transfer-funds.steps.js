import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { transferFundsPage } from "../pages/TransferFundsPage.js";

When("accede a la sección de transferencia de fondos", () => {
  transferFundsPage.open();
});

When("selecciona cuentas de origen y destino diferentes", () => {
  cy.fixture("transfer").then((transfer) => {
    transferFundsPage.selectAccounts(
      transfer.fromAccountId,
      transfer.toAccountId,
    );
  });
});

When("ingresa el monto y la descripción de la transferencia", () => {
  cy.fixture("transfer").then((transfer) => {
    transferFundsPage.enterTransferDetails(
      transfer.amount,
      transfer.description,
    );
  });
});

When("deja vacío el importe de la transferencia", () => {
  transferFundsPage.leaveAmountEmpty();
});

When("ingresa el importe {string} en la transferencia", (amount) => {
  transferFundsPage.enterAmount(amount);
});

When("continúa con la transferencia", () => {
  transferFundsPage.continueTransfer();
});

Then("debe visualizar la pantalla de verificación de la transferencia", () => {
  cy.fixture("transfer").then((transfer) => {
    transferFundsPage.assertVerificationScreen(transfer);
  });
});

When("confirma la transferencia", () => {
  transferFundsPage.confirmTransfer();
});

Then("debe visualizar que la transferencia fue completada correctamente", () => {
  cy.fixture("transfer").then((transfer) => {
    transferFundsPage.assertTransferWasSuccessful(transfer);
  });
});

Then("la validación requerida debe impedir continuar la transferencia", () => {
  transferFundsPage.assertAmountIsRequired();
});

Then(
  "la aplicación permite verificar la transferencia con importe {string}",
  (amount) => {
    transferFundsPage.assertInvalidAmountReachesVerification(amount);
  },
);
