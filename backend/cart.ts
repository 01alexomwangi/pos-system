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