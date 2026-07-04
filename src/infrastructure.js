import { sleep } from './utils.js';

export class TransientError extends Error {
  constructor(message, code = 'TRANSIENT_FAILURE') {
    super(message);
    this.name = 'TransientError';
    this.code = code;
    this.recoverable = true;
  }
}

export class FatalError extends Error {
  constructor(message, code = 'FATAL_ERROR') {
    super(message);
    this.name = 'FatalError';
    this.code = code;
    this.recoverable = false;
  }
}

export class DataStore {
  constructor(customers, orders) {
    this.customers = new Map(customers.map(c => [c.id, c]));
    this.orders = new Map(orders.map(o => [o.id, o]));
    this._latencyMs = 15;
    this._failureRate = 0.1;
    this._callCount = 0;
  }

  setLatency(ms) { this._latencyMs = ms; }
  setFailureRate(rate) { this._failureRate = rate; }
  getCallCount() { return this._callCount; }
  resetCallCount() { this._callCount = 0; }

  async getCustomer(customerId) {
    this._callCount++;
    await sleep(this._latencyMs);
    if (Math.random() < this._failureRate) {
      throw new TransientError(`Failed to fetch customer ${customerId}`, 'DB_TIMEOUT');
    }
    const c = this.customers.get(customerId);
    if (!c) throw new FatalError(`Customer ${customerId} not found`, 'NOT_FOUND');
    return c;
  }

  async lookupOrder(orderId) {
    this._callCount++;
    await sleep(this._latencyMs);
    if (Math.random() < this._failureRate) {
      throw new TransientError(`Failed to fetch order ${orderId}`, 'DB_TIMEOUT');
    }
    const o = this.orders.get(orderId);
    if (!o) throw new FatalError(`Order ${orderId} not found`, 'NOT_FOUND');
    return o;
  }

  async getOrdersByCustomer(customerId) {
    this._callCount++;
    await sleep(this._latencyMs);
    if (Math.random() < this._failureRate) {
      throw new TransientError(`Failed to fetch orders for ${customerId}`, 'DB_TIMEOUT');
    }
    return Array.from(this.orders.values()).filter(o => o.customerId === customerId);
  }

  async getCustomerWithOrders(customerId) {
    const customer = await this.getCustomer(customerId);
    const orders = await this.getOrdersByCustomer(customerId);
    return { customer, orders };
  }
}
