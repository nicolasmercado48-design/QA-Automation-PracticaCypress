export class BasePage {
  visit(path) {
    return cy.visit(path);
  }

  click(selector) {
    return cy.get(selector).should("be.visible").click();
  }

  typeText(selector, text, options = {}) {
    return cy.get(selector).type(text, options);
  }

  clearAndType(selector, text, options = {}) {
    return cy.get(selector).clear().type(text, options);
  }

  selectOption(selector, value) {
    return cy.get(selector).select(value).should("have.value", value);
  }

  assertVisible(selector) {
    return cy.get(selector).should("be.visible");
  }

  assertContainsText(selector, text) {
    return this.assertVisible(selector).and("contain.text", text);
  }

  assertPathname(path) {
    return cy.location("pathname").should("eq", path);
  }
}
