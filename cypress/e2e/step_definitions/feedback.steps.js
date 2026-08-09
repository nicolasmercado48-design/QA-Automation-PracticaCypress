import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { feedbackPage } from "../pages/FeedbackPage.js";

When("accede al formulario de feedback", () => {
  feedbackPage.open();
});

When("completa todos los campos del feedback con datos de prueba", () => {
  cy.fixture("feedbackData").then(({ validFeedback }) => {
    feedbackPage.completeForm(validFeedback);
  });
});

When("envía el feedback", () => {
  feedbackPage.submit();
});

Then("debe visualizar la confirmación real del feedback", () => {
  cy.fixture("feedbackData").then(({ validFeedback }) => {
    feedbackPage.assertFeedbackWasSent(validFeedback.name);
  });
});
