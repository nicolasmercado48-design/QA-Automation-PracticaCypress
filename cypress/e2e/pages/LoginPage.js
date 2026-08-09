import { BasePage } from "./BasePage";

class LoginPage extends BasePage {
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
    this.visit("/index.html");
    cy.get(this.selectors.homeSignInButton)
      .should("be.visible")
      .and("be.enabled");
  }

  openLoginForm() {
    this.click(this.selectors.homeSignInButton);
    this.assertPathname("/login.html");
  }

  assertLoginFormIsVisible() {
    this.assertVisible(this.selectors.usernameInput);
    this.assertVisible(this.selectors.passwordInput);
    cy.get(this.selectors.submitButton)
      .should("be.visible")
      .and("be.enabled");
  }

  login(username, password) {
    this.clearAndType(this.selectors.usernameInput, username);
    this.clearAndType(this.selectors.passwordInput, password, {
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
    this.clearAndType(this.selectors.usernameInput, username);
    this.clearAndType(this.selectors.passwordInput, password, { log: false });
    cy.get(this.selectors.submitButton).click();
  }

  submitEmptyLogin() {
    cy.get(this.selectors.usernameInput).should("have.value", "");
    cy.get(this.selectors.passwordInput).should("have.value", "");
    cy.get(this.selectors.submitButton).click();
  }

  assertLoginWasRejected() {
    this.assertPathname("/login.html");
    this.assertVisible(this.selectors.loginForm);
    cy.get(this.selectors.accountSummaryTab).should("not.exist");
    cy.get(this.selectors.errorMessage)
      .should("be.visible")
      .and("contain.text", "Login and/or password are wrong.");
  }

  assertSuccessfulLogin() {
    this.assertPathname("/bank/account-summary.html");
    this.assertContainsText(this.selectors.accountSummaryTab, "Account Summary");
  }

  assertLoggedInUser(username) {
    cy.get(this.selectors.loggedInUserMenu)
      .should("be.visible")
      .and("contain.text", username);
  }
}

export const loginPage = new LoginPage();
