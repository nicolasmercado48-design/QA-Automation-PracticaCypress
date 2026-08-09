import { BaseService } from "./BaseService.js";

class PayBillsService extends BaseService {
  getPayeeDetails(payeeId, options = {}) {
    return this.postForm(
      "/bank/pay-bills-get-payee-details.html",
      { payeeId },
      options,
    );
  }

  getConversionRate(currencyId, options = {}) {
    return this.postForm(
      "/bank/pay-bills-conversion-rate-for-currency.html",
      { currencyId },
      options,
    );
  }
}

export const payBillsService = new PayBillsService();
