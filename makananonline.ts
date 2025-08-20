interface Order {
  id: number;
  customer: string;
  menu: string;
  qty: number;
  price: number;
}

let orders: Order[] = [
  { id: 1, customer: "Andi", menu: "Nasi Goreng", qty: 2, price: 20000 },
  { id: 2, customer: "Budi", menu: "Mie Ayam", qty: 1, price: 15000 },
  { id: 3, customer: "Citra", menu: "Es Teh", qty: 3, price: 5000 },
  { id: 4, customer: "Andi", menu: "Es Jeruk", qty: 1, price: 8000 },
];

// 1. (pakai .map)
let totalPerOrder = orders.map((order) => ({
  ...order,
  total: order.qty * order.price,
}));
console.log("\n=== Total harga per pesanan ===");
console.log(totalPerOrder);

// 2. (pakai .forEach + .push)
let customerTotals: { customer: string; total: number }[] = [];
orders.forEach((order) => {
  customerTotals.push({
    customer: order.customer,
    total: order.qty * order.price,
  });
});
console.log("\n=== Nama pelanggan + total harga ===");
console.log(customerTotals);

// 3. (pakai .filter)
let moreThanOne = orders.filter((order) => order.qty > 1);
console.log("\n=== Pesanan dengan qty > 1 ===");
console.log(moreThanOne);
