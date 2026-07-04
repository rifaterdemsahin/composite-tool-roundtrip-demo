import { FatalError, TransientError } from './infrastructure.js';
import { sleep } from './utils.js';

export class ResilientSubagent {
  constructor(dataStore) {
    this.dataStore = dataStore;
    this.name = 'ResilientSubagent';
    this.maxRetries = 2;
  }

  async process(query) {
    const { type, id } = query;
    const attemptLog = [];
    let partialResults = [];

    try {
      if (type === 'get_customer_with_orders') {
        const composite = await this._withRetry(
          () => this.dataStore.getCustomerWithOrders(id),
          `getCustomerWithOrders(${id})`,
          attemptLog
        );
        partialResults.push({ step: 'get_customer_with_orders', data: composite });
        return {
          status: 'success',
          result: composite,
          partialResults,
          attemptLog,
          errorContext: null,
        };
      }

      if (type === 'get_customer') {
        const customer = await this._withRetry(
          () => this.dataStore.getCustomer(id),
          `getCustomer(${id})`,
          attemptLog
        );
        partialResults.push({ step: 'get_customer', data: customer });
        return {
          status: 'success',
          result: customer,
          partialResults,
          attemptLog,
          errorContext: null,
        };
      }

      if (type === 'lookup_order') {
        const order = await this._withRetry(
          () => this.dataStore.lookupOrder(id),
          `lookupOrder(${id})`,
          attemptLog
        );
        partialResults.push({ step: 'lookup_order', data: order });
        return {
          status: 'success',
          result: order,
          partialResults,
          attemptLog,
          errorContext: null,
        };
      }

      throw new FatalError(`Unknown query type: ${type}`);
    } catch (err) {
      if (err instanceof FatalError) {
        return {
          status: 'escalated',
          result: null,
          partialResults,
          attemptLog,
          errorContext: { message: err.message, code: err.code, recoverable: false },
        };
      }
      return {
        status: 'failed',
        result: null,
        partialResults,
        attemptLog,
        errorContext: { message: err.message, code: err.code || 'UNKNOWN', recoverable: true },
      };
    }
  }

  async _withRetry(fn, label, log) {
    let lastError;
    for (let attempt = 0; attempt <= this.maxRetries; attempt++) {
      try {
        const result = await fn();
        log.push({ step: label, attempt, status: 'success' });
        return result;
      } catch (err) {
        lastError = err;
        log.push({ step: label, attempt, status: 'error', error: err.message, code: err.code });
        if (!err.recoverable) throw err;
        if (attempt < this.maxRetries) {
          const backoff = Math.pow(2, attempt) * 10;
          await sleep(backoff);
        }
      }
    }
    throw lastError;
  }
}
