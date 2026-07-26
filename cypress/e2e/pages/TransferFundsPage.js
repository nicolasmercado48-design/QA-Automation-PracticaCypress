class TransferFundsPage {
  selectors = {
    transferFundsTab: "#transfer_funds_tab a",
    transferFundsContent: "#transfer_funds_content",
    pageTitle: "#transfer_funds_content h2",
    fromAccountSelect: "#tf_fromAccountId",
    toAccountSelect: "#tf_toAccountId",
    amountInput: "#tf_amount",
    descriptionInput: "#tf_description",
    submitButton: "#btn_submit",
    successMessage: "#transfer_funds_content .alert-success",
  };

  open() {
    cy.get(this.selectors.transferFundsTab)
      .should("be.visible")
      .click();

    cy.location("pathname").should("eq", "/bank/transfer-funds.html");
    cy.get(this.selectors.pageTitle)
      .should("be.visible")
      .and("contain.text", "Transfer Money & Make Payments");
  }

  selectAccounts(fromAccountId, toAccountId) {
    if (fromAccountId === toAccountId) {
      throw new Error("La cuenta de origen debe ser diferente de la cuenta de destino.");
    }

    cy.get(this.selectors.fromAccountSelect)
      .select(fromAccountId)
      .should("have.value", fromAccountId);

    cy.get(this.selectors.toAccountSelect)
      .select(toAccountId)
      .should("have.value", toAccountId);
  }

  enterTransferDetails(amount, description) {
    cy.get(this.selectors.amountInput)
      .clear()
      .type(amount)
      .should("have.value", amount);

    cy.get(this.selectors.descriptionInput)
      .clear()
      .type(description)
      .should("have.value", description);
  }

  enterAmount(amount) {
    cy.get(this.selectors.amountInput)
      .clear()
      .type(String(amount))
      .should("have.value", String(amount));
  }

  leaveAmountEmpty() {
    cy.get(this.selectors.amountInput).clear().should("have.value", "");
  }

  continueTransfer() {
    cy.get(this.selectors.submitButton)
      .should("be.visible")
      .and("be.enabled")
      .click();
  }

  assertAmountIsRequired() {
    cy.location("pathname").should("eq", "/bank/transfer-funds.html");
    cy.get(this.selectors.amountInput)
      .should("match", ":invalid")
      .then(($input) => {
        expect($input[0].validity.valueMissing).to.eq(true);
        expect($input[0].validationMessage).not.to.be.empty;
      });
  }

  assertInvalidAmountReachesVerification(amount) {
    cy.location("pathname").should("eq", "/bank/transfer-funds-verify.html");
    cy.get(this.selectors.pageTitle)
      .should("be.visible")
      .and("contain.text", "Verify");
    cy.get(this.selectors.amountInput)
      .should("be.disabled")
      .and("have.value", String(amount));
    cy.get(this.selectors.submitButton)
      .should("be.visible")
      .and("be.enabled");
  }

  assertVerificationScreen(transfer) {
    cy.location("pathname").should("eq", "/bank/transfer-funds-verify.html");
    cy.get(this.selectors.pageTitle)
      .should("be.visible")
      .and("contain.text", "Verify");
    cy.get(this.selectors.fromAccountSelect)
      .should("be.disabled")
      .and("have.value", transfer.expectedFromAccount);
    cy.get(this.selectors.toAccountSelect)
      .should("be.disabled")
      .and("have.value", transfer.expectedToAccount);
    cy.get(this.selectors.amountInput)
      .should("be.disabled")
      .and("have.value", transfer.amount);
    cy.get(this.selectors.descriptionInput)
      .should("be.disabled")
      .and("have.value", transfer.description);
  }

  confirmTransfer() {
    cy.get(this.selectors.submitButton)
      .should("be.visible")
      .and("be.enabled")
      .click();
  }

  assertTransferWasSuccessful(transfer) {
    cy.location("pathname").should("eq", "/bank/transfer-funds-confirm.html");
    cy.get(this.selectors.pageTitle)
      .should("be.visible")
      .and("contain.text", "Confirm");
    cy.get("#transfer_funds_content .alert-success")
      .should("be.visible")
      .and("contain.text", "You successfully submitted your transaction.");
    cy.get(this.selectors.transferFundsContent)
      .should("contain.text", transfer.expectedFromAccount)
      .and("contain.text", transfer.expectedToAccount)
      .and("contain.text", `$ ${transfer.amount}`);
  }
}

export const transferFundsPage = new TransferFundsPage();
