class AccountActivityPage {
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
    cy.get(this.selectors.accountActivityTab).should("be.visible").click();
    cy.location("pathname").should("eq", "/bank/account-activity.html");
    cy.get(this.selectors.pageTitle)
      .should("be.visible")
      .and("contain.text", "Show Transactions");
  }

  selectAccount(accountId) {
    cy.get(this.selectors.accountSelect)
      .select(accountId)
      .should("have.value", accountId);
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
    cy.get(this.selectors.pageTitle)
      .should("be.visible")
      .and("contain.text", "Find Transactions");
  }

  filterByType(type) {
    cy.get(this.selectors.typeSelect).select(type).should("have.value", type);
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
