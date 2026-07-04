import { FatalError, TransientError } from './infrastructure.js';

export class NaiveSubagent {
  constructor(dataStore) {
    this.dataStore = dataStore;
    this.name = 'NaiveSubagent';
  }

  async process(query) {
    const { type, id } = query;
    const errors = [];
    let result = null;

    try {
      if (type === 'get_customer_with_orders') {
        const c = await this.dataStore.getCustomer(id);
        await this.dataStore.getOrdersByCustomer(id);
        result = { customer: c };
      } else if (type === 'get_customer') {
        result = await this.dataStore.getCustomer(id);
      } else if (type === 'lookup_order') {
        result = await this.dataStore.lookupOrder(id);
      } else {
        throw new FatalError(`Unknown query type: ${type}`);
      }
    } catch (err) {
      errors.push({ step: type, error: err.message, code: err.code });
      throw err;
    }

    return { status: 'success', result, errors, attemptedAt: Date.now() };
  }
}
