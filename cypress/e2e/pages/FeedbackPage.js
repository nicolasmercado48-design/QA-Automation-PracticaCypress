class FeedbackPage {
  selectors = {
    feedbackLink: "#feedback",
    pageTitle: "#feedback-title",
    nameInput: "#name",
    emailInput: "#email",
    subjectInput: "#subject",
    commentInput: "#comment",
    submitButton: 'input[name="submit"]',
  };

  open() {
    cy.get(this.selectors.feedbackLink).should("be.visible").click();
    cy.location("pathname").should("eq", "/feedback.html");
    cy.get(this.selectors.pageTitle)
      .should("be.visible")
      .and("contain.text", "Feedback");
  }

  completeForm({ name, email, subject, comment }) {
    cy.get(this.selectors.nameInput).type(name);
    cy.get(this.selectors.emailInput).type(email);
    cy.get(this.selectors.subjectInput).type(subject);
    cy.get(this.selectors.commentInput).type(comment);
  }

  submit() {
    cy.get(this.selectors.submitButton).should("be.visible").click();
  }

  assertFeedbackWasSent(name) {
    cy.location("pathname").should("eq", "/sendFeedback.html");
    cy.get(this.selectors.pageTitle)
      .should("be.visible")
      .and("contain.text", "Feedback");
    cy.contains(`Thank you for your comments, ${name}.`).should("be.visible");
  }
}

export const feedbackPage = new FeedbackPage();
