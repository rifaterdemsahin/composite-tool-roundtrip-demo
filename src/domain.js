export class Customer {
  constructor(id, name, email, tier) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.tier = tier;
  }
}

export class Order {
  constructor(id, customerId, amount, status, items) {
    this.id = id;
    this.customerId = customerId;
    this.amount = amount;
    this.status = status;
    this.items = items;
  }
}

export class CustomerWithOrders {
  constructor(customer, orders) {
    this.customer = customer;
    this.orders = orders;
  }
}

export const TIERS = ['bronze', 'silver', 'gold', 'platinum'];

export function generateTestCorpus(count = 20) {
  const customers = [
    new Customer('C001', 'Alice Corp', 'alice@example.com', 'gold'),
    new Customer('C002', 'Bob Industries', 'bob@example.com', 'silver'),
    new Customer('C003', 'Charlie LLC', 'charlie@example.com', 'platinum'),
    new Customer('C004', 'Diana Ltd', 'diana@example.com', 'bronze'),
    new Customer('C005', 'Eve Partners', 'eve@example.com', 'gold'),
    new Customer('C006', 'Frank Group', 'frank@example.com', 'silver'),
    new Customer('C007', 'Grace LLC', 'grace@example.com', 'platinum'),
    new Customer('C008', 'Henry Ltd', 'henry@example.com', 'bronze'),
  ];

  const orders = [
    new Order('O001', 'C001', 15000, 'shipped', ['widget-a', 'widget-b']),
    new Order('O002', 'C001', 22000, 'processing', ['gadget-x']),
    new Order('O003', 'C002', 5000, 'pending', ['widget-a']),
    new Order('O004', 'C003', 45000, 'shipped', ['gadget-x', 'gadget-y', 'widget-b']),
    new Order('O005', 'C003', 12000, 'delivered', ['widget-a']),
    new Order('O006', 'C004', 3000, 'cancelled', ['gadget-x']),
    new Order('O007', 'C005', 28000, 'processing', ['widget-a', 'widget-b', 'gadget-y']),
    new Order('O008', 'C005', 9500, 'pending', ['widget-a']),
    new Order('O009', 'C006', 8000, 'shipped', ['gadget-x']),
    new Order('O010', 'C006', 12000, 'processing', ['widget-b']),
    new Order('O011', 'C007', 56000, 'shipped', ['widget-a', 'gadget-x', 'gadget-y']),
    new Order('O012', 'C008', 2000, 'pending', ['widget-a']),
  ];

  const resolutions = [
    { customerId: 'C001', orderId: 'O001' },
    { customerId: 'C003', orderId: 'O004' },
    { customerId: 'C002', orderId: 'O003' },
    { customerId: 'C005', orderId: 'O007' },
    { customerId: 'C006', orderId: 'O009' },
    { customerId: 'C007', orderId: 'O011' },
    { customerId: 'C004', orderId: 'O006' },
    { customerId: 'C001', orderId: 'O002' },
    { customerId: 'C008', orderId: 'O012' },
    { customerId: 'C005', orderId: 'O008' },
  ];

  const naiveQueries = resolutions.flatMap(r => [
    { type: 'get_customer', id: r.customerId },
    { type: 'lookup_order', id: r.orderId },
  ]);

  const resilientQueries = resolutions.map(r =>
    ({ type: 'get_customer_with_orders', id: r.customerId })
  );

  return {
    customers,
    orders,
    resolutions,
    naiveQueries,
    resilientQueries,
    get queries() { return this.naiveQueries; },
  };
}
