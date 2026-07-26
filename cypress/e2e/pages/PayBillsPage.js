class PayBillsPage {
  selectors = {
    payBillsTab: "#pay_bills_tab a",
    pageTitle: "#tabs h2",
    payeeSelect: "#sp_payee",
    accountSelect: "#sp_account",
    amountInput: "#sp_amount",
    dateInput: "#sp_date",
    descriptionInput: "#sp_description",
    payButton: "#pay_saved_payees",
    alertContainer: "#alert_container",
    alertContent: "#alert_content",
  };

  openSavedPayee() {
    cy.get(this.selectors.payBillsTab).should("be.visible").click();
    cy.location("pathname").should("eq", "/bank/pay-bills.html");
    cy.get(this.selectors.pageTitle)
      .should("be.visible")
      .and("contain.text", "Make payments to your saved payees");
  }

  fillPayment({
    payee = "sprint",
    account = "1",
    amount,
    date,
    description,
  }) {
    if (payee !== null) {
      cy.get(this.selectors.payeeSelect).select(payee).should("have.value", payee);
    }
    cy.get(this.selectors.accountSelect)
      .select(account)
      .should("have.value", account);
    if (amount !== undefined) {
      cy.get(this.selectors.amountInput)
        .clear()
        .type(amount)
        .should("have.value", amount);
    }
    if (date !== undefined) {
      cy.get(this.selectors.dateInput)
        .clear()
        .type(`${date}{esc}`)
        .should("have.value", date);
    }
    if (description) {
      cy.get(this.selectors.descriptionInput).clear().type(description);
    }
  }

  clearPayeeSelection() {
    cy.get(this.selectors.payeeSelect)
      .then(($select) => {
        $select[0].selectedIndex = -1;
        $select[0].dispatchEvent(new Event("change", { bubbles: true }));
      })
      .then(($select) => {
        expect($select[0].selectedIndex).to.eq(-1);
      });
  }

  submitPayment() {
    cy.get(this.selectors.payButton).should("be.visible").and("be.enabled").click();
  }

  assertPaymentWasSuccessful() {
    cy.get(this.selectors.alertContainer).should("be.visible");
    cy.get(this.selectors.alertContent)
      .should("be.visible")
      .and("contain.text", "The payment was successfully submitted.");
  }

  assertRequiredFieldPreventsPayment(selector) {
    cy.location("pathname").should("eq", "/bank/pay-bills.html");
    cy.get(selector)
      .should("match", ":invalid")
      .then(($input) => {
        expect($input[0].validity.valueMissing).to.eq(true);
        expect($input[0].validationMessage).not.to.be.empty;
      });
    cy.get(this.selectors.alertContainer).should("not.be.visible");
  }

  assertAmountIsRequired() {
    this.assertRequiredFieldPreventsPayment(this.selectors.amountInput);
  }

  assertDateIsRequired() {
    this.assertRequiredFieldPreventsPayment(this.selectors.dateInput);
  }

  assertPaymentWithoutPayeeWasSubmitted() {
    cy.get(this.selectors.alertContainer).should("be.visible");
    cy.get(this.selectors.alertContent)
      .should("be.visible")
      .and("contain.text", "The payment was successfully submitted.");
  }
}

export const payBillsPage = new PayBillsPage();
