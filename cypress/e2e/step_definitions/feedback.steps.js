import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { feedbackPage } from "../pages/FeedbackPage.js";

const feedbackData = {
  name: "Usuario de Prueba",
  email: "qa@example.test",
  subject: "Consulta automatizada",
  comment: "Comentario de prueba automatizada.",
};

When("accede al formulario de feedback", () => {
  feedbackPage.open();
});

When("completa todos los campos del feedback con datos de prueba", () => {
  feedbackPage.completeForm(feedbackData);
});

When("envía el feedback", () => {
  feedbackPage.submit();
});

Then("debe visualizar la confirmación real del feedback", () => {
  feedbackPage.assertFeedbackWasSent(feedbackData.name);
});
