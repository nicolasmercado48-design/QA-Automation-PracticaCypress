import { BasePage } from "./BasePage";

class FeedbackPage extends BasePage {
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
    this.click(this.selectors.feedbackLink);
    this.assertPathname("/feedback.html");
    this.assertContainsText(this.selectors.pageTitle, "Feedback");
  }

  completeForm({ name, email, subject, comment }) {
    this.typeText(this.selectors.nameInput, name);
    this.typeText(this.selectors.emailInput, email);
    this.typeText(this.selectors.subjectInput, subject);
    this.typeText(this.selectors.commentInput, comment);
  }

  submit() {
    cy.get(this.selectors.submitButton).should("be.visible").click();
  }

  assertFeedbackWasSent(name) {
    this.assertPathname("/sendFeedback.html");
    this.assertContainsText(this.selectors.pageTitle, "Feedback");
    cy.contains(`Thank you for your comments, ${name}.`).should("be.visible");
  }
}

export const feedbackPage = new FeedbackPage();
