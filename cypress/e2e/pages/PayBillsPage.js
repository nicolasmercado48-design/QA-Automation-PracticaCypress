import { BasePage } from "./BasePage";

class PayBillsPage extends BasePage {
  selectors = {
    payBillsTab: "#pay_bills_tab a",
    tabs: "#tabs",
    pageTitle: "#tabs h2",
    payeeSelect: "#sp_payee",
    accountSelect: "#sp_account",
    amountInput: "#sp_amount",
    dateInput: "#sp_date",
    descriptionInput: "#sp_description",
    payButton: "#pay_saved_payees",
    alertContainer: "#alert_container",
    alertContent: "#alert_content",
    purchaseCurrencyTitle: "#ui-tabs-3 h2",
    currencySelect: "#pc_currency",
    purchaseAmountInput: "#pc_amount",
    amountInDollarsRadio: "#pc_inDollars_true",
    calculateCostsButton: "#pc_calculate_costs",
    sellRate: "#sp_sell_rate",
    conversionAmount: "#pc_conversion_amount",
  };

  openSavedPayee() {
    this.click(this.selectors.payBillsTab);
    this.assertPathname("/bank/pay-bills.html");
    this.assertContainsText(
      this.selectors.pageTitle,
      "Make payments to your saved payees",
    );
  }

  openPurchaseForeignCurrency() {
    this.openSavedPayee();
    cy.get(this.selectors.tabs)
      .contains("a", "Purchase Foreign Currency")
      .should("be.visible")
      .click();
    this.assertContainsText(
      this.selectors.purchaseCurrencyTitle,
      "Purchase foreign currency cash",
    );
  }

  mockConversionRate() {
    cy.intercept(
      "POST",
      "/bank/pay-bills-conversion-rate-for-currency.html",
      {
        statusCode: 200,
        headers: { "content-type": "application/json;charset=UTF-8" },
        body: { data: [2.5] },
      },
    ).as("conversionRateMock");
  }

  selectCurrency(currencyId) {
    this.selectOption(this.selectors.currencySelect, currencyId);
  }

  waitForConversionRateMock() {
    cy.wait("@conversionRateMock")
      .its("response.statusCode")
      .should("eq", 200);
  }

  enterPurchaseAmountInDollars(amount) {
    this.clearAndType(this.selectors.purchaseAmountInput, amount)
      .should("have.value", amount);
    cy.get(this.selectors.amountInDollarsRadio).check().should("be.checked");
  }

  calculateConversion() {
    cy.get(this.selectors.calculateCostsButton)
      .should("be.visible")
      .and("be.enabled")
      .click();
  }

  assertControlledConversionRate() {
    cy.get(this.selectors.sellRate)
      .should("be.visible")
      .and("contain.text", "2.5");
    cy.get(this.selectors.conversionAmount)
      .should("be.visible")
      .and("not.be.empty");
  }

  fillPayment({
    payee = "sprint",
    account = "1",
    amount,
    date,
    description,
  }) {
    if (payee !== null) {
      this.selectOption(this.selectors.payeeSelect, payee);
    }
    this.selectOption(this.selectors.accountSelect, account);
    if (amount !== undefined) {
      this.clearAndType(this.selectors.amountInput, amount)
        .should("have.value", amount);
    }
    if (date !== undefined) {
      this.clearAndType(this.selectors.dateInput, `${date}{esc}`)
        .should("have.value", date);
    }
    if (description) {
      this.clearAndType(this.selectors.descriptionInput, description);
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
    this.assertPathname("/bank/pay-bills.html");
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
