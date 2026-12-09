export {};

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

const products: Product[] = [
  { id: 1, name: "Milk", price: 60, stock: 20 },
  { id: 2, name: "Bread", price: 55, stock: 15 },
  { id: 3, name: "Sugar", price: 180, stock: 8 },
  { id: 4, name: "Rice", price: 150, stock: 30 },
];

console.log(products);
console.log("First product:", products[0].name);
console.log("Price of Bread:", products[1].price);
const last = products[products.length - 1];
console.log("Last product:", last.name, last.price);


// ── map: transform every item into something else ──
// Result: a new array of just the names
const names = products.map(p => p.name);
console.log("Names:", names);

// ── filter: keep only the items that pass a test ──
// Result: a new array with only the low-stock products
const lowStock = products.filter(p => p.stock < 10);
console.log("Low stock:", lowStock);

// ── reduce: combine all items into ONE value ──
// Result: the total value of all stock on the shelves
const stockValue = products.reduce((total, p) => total + p.price * p.stock, 0);
console.log("Stock value:", stockValue);

// Exercise 1: prices with 16% VAT
const pricesWithVat = products.map(p => p.price * 1.16);
console.log("With VAT:", pricesWithVat);

// Exercise 2: names of products priced above 100
const expensive = products.filter(p => p.price > 100).map(p => p.name);
console.log("Above 100:", expensive);

// Exercise 3: total units in stock
const totalUnits: number = products.reduce((sum, p) => sum + p.stock, 0);
console.log("Total units:", totalUnits);