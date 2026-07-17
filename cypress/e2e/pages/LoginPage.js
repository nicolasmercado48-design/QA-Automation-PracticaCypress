class LoginPage {
  selectors = {
    homeSignInButton: "#signin_button",
    usernameInput: "#user_login",
    passwordInput: "#user_password",
    submitButton: 'input[name="submit"]',
    accountSummaryTab: "#account_summary_tab",
    loggedInUserMenu: "#settingsBox",
  };

  visitHome() {
    cy.visit("/index.html");
    cy.get(this.selectors.homeSignInButton)
      .should("be.visible")
      .and("be.enabled");
  }

  openLoginForm() {
    cy.get(this.selectors.homeSignInButton).click();
    cy.location("pathname").should("eq", "/login.html");
  }

  assertLoginFormIsVisible() {
    cy.get(this.selectors.usernameInput).should("be.visible");
    cy.get(this.selectors.passwordInput).should("be.visible");
    cy.get(this.selectors.submitButton)
      .should("be.visible")
      .and("be.enabled");
  }

  login(username, password) {
    cy.get(this.selectors.usernameInput).clear().type(username);
    cy.get(this.selectors.passwordInput).clear().type(password, {
      log: false,
    });
    cy.get(this.selectors.submitButton).click();
  }

  assertSuccessfulLogin() {
    cy.location("pathname").should("eq", "/bank/account-summary.html");
    cy.get(this.selectors.accountSummaryTab)
      .should("be.visible")
      .and("contain.text", "Account Summary");
  }

  assertLoggedInUser(username) {
    cy.get(this.selectors.loggedInUserMenu)
      .should("be.visible")
      .and("contain.text", username);
  }
}

export const loginPage = new LoginPage();
