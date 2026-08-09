import { BasePage } from "./BasePage";

class AccountActivityPage extends BasePage {
  selectors = {
    accountActivityTab: "#account_activity_tab a",
    tabs: "#tabs",
    pageTitle: "#tabs h2",
    accountSelect: "#aa_accountId",
    transactionsTable: "#all_transactions_for_account table",
    typeSelect: "#aa_type",
    findButton: "#find_transactions_form button[type='submit']",
    filteredContainer: "#filtered_transactions_for_account",
  };

  open() {
    this.click(this.selectors.accountActivityTab);
    this.assertPathname("/bank/account-activity.html");
    this.assertContainsText(this.selectors.pageTitle, "Show Transactions");
  }

  selectAccount(accountId) {
    this.selectOption(this.selectors.accountSelect, accountId);
  }

  mockEmptyTransactions() {
    cy.intercept(
      "POST",
      "/bank/account-activity-show-transactions.html",
      {
        statusCode: 200,
        headers: { "content-type": "text/html;charset=UTF-8" },
        body: `
          <table class="table table-condensed table-hover">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Deposit</th>
                <th>Withdrawal</th>
              </tr>
            </thead>
            <tbody></tbody>
          </table>
        `,
      },
    ).as("emptyTransactionsMock");
  }

  waitForEmptyTransactionsMock() {
    cy.wait("@emptyTransactionsMock")
      .its("response.statusCode")
      .should("eq", 200);
  }

  assertEmptyTransactionsTable() {
    cy.get(this.selectors.transactionsTable).should("be.visible");
    cy.get(`${this.selectors.transactionsTable} thead`)
      .should("contain.text", "Date")
      .and("contain.text", "Description")
      .and("contain.text", "Deposit")
      .and("contain.text", "Withdrawal");
    cy.get(`${this.selectors.transactionsTable} tbody`)
      .should("exist")
      .children("tr")
      .should("have.length", 0);
  }

  assertTransactionsAreVisible() {
    cy.get(this.selectors.transactionsTable).should("be.visible");
    cy.get(`${this.selectors.transactionsTable} thead`)
      .should("contain.text", "Date")
      .and("contain.text", "Description");
    cy.get(`${this.selectors.transactionsTable} tbody tr`)
      .its("length")
      .should("be.greaterThan", 0);
  }

  openFindTransactions() {
    cy.get(this.selectors.tabs)
      .contains("a", "Find Transactions")
      .should("be.visible")
      .click();
    this.assertContainsText(this.selectors.pageTitle, "Find Transactions");
  }

  filterByType(type) {
    this.selectOption(this.selectors.typeSelect, type);
    cy.get(this.selectors.findButton).should("be.visible").click();
  }

  assertFilteredResultsAreDisplayed() {
    cy.get(this.selectors.filteredContainer).should("be.visible").and("not.be.empty");
    cy.get(this.selectors.filteredContainer).then(($container) => {
      const hasRows = $container.find("table tbody tr").length > 0;
      const text = $container.text().trim();

      expect(hasRows || /no (results|transactions)/i.test(text)).to.eq(true);
    });
  }
}

export const accountActivityPage = new AccountActivityPage();
