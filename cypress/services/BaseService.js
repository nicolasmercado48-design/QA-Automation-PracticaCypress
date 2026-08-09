export class BaseService {
  postForm(url, body, options = {}) {
    return cy.request({
      ...options,
      method: "POST",
      url,
      form: true,
      body,
    });
  }
}
