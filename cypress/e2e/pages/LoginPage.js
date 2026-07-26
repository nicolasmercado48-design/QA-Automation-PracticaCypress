class LoginPage {
  selectors = {
    homeSignInButton: "#signin_button",
    usernameInput: "#user_login",
    passwordInput: "#user_password",
    submitButton: 'input[name="submit"]',
    loginForm: "#login_form",
    errorMessage: "#login_form .alert-error",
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
    cy.request({ method: "GET", url: "/login.html", log: false }).then(
      ({ body }) => {
        const token = body.match(/name="user_token" value="([^"]+)"/)?.[1];

        expect(token, "token de autenticación")
          .to.be.a("string")
          .and.not.be.empty;

        cy.request({
          method: "POST",
          url: "/signin.html",
          form: true,
          followRedirect: false,
          log: false,
          body: {
            user_login: username,
            user_password: password,
            user_token: token,
            submit: "Sign in",
          },
        }).then((response) => {
          expect(response.status).to.eq(302);
          expect(response.redirectedToUrl).to.contain("/auth/accept-certs.html");
        });
      },
    );

    cy.visit("/bank/account-summary.html");
  }

  loginWithInvalidCredentials(username, password) {
    cy.get(this.selectors.usernameInput).clear().type(username);
    cy.get(this.selectors.passwordInput).clear().type(password, { log: false });
    cy.get(this.selectors.submitButton).click();
  }

  submitEmptyLogin() {
    cy.get(this.selectors.usernameInput).should("have.value", "");
    cy.get(this.selectors.passwordInput).should("have.value", "");
    cy.get(this.selectors.submitButton).click();
  }

  assertLoginWasRejected() {
    cy.location("pathname").should("eq", "/login.html");
    cy.get(this.selectors.loginForm).should("be.visible");
    cy.get(this.selectors.accountSummaryTab).should("not.exist");
    cy.get(this.selectors.errorMessage)
      .should("be.visible")
      .and("contain.text", "Login and/or password are wrong.");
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
