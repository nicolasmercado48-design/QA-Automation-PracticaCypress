import { When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { payBillsService } from "../../services/PayBillsService.js";

When("consulta los detalles del beneficiario Sprint mediante el servicio", () => {
  payBillsService.getPayeeDetails("sprint").as("serviceResponse");
});

Then("debe recibir correctamente los detalles del beneficiario", () => {
  cy.get("@serviceResponse").then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body.data).to.be.an("array").and.not.be.empty;
    expect(response.body.data[0]).to.contain("Sprint account");
  });
});

When("consulta la tasa de conversión de AUD mediante el servicio", () => {
  payBillsService.getConversionRate("AUD").as("serviceResponse");
});

Then("debe recibir correctamente la tasa de conversión", () => {
  cy.get("@serviceResponse").then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body.data).to.be.an("array").and.not.be.empty;
    expect(response.body.data[0]).to.be.a("number").and.be.greaterThan(0);
  });
});
