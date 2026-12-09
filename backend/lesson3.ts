export {};

interface Product {
  id: number;
  name: string;
  priceCents: number; // money as whole numbers: KES 60 = 6000
  stock: number;
}

interface CartItem {
  product: Product;
  quantity: number;
}

const products: Product[] = [
  { id: 1, name: "Milk",  priceCents: 6000,  stock: 20 },
  { id: 2, name: "Bread", priceCents: 5500,  stock: 15 },
  { id: 3, name: "Sugar", priceCents: 18000, stock: 8 },
  { id: 4, name: "Rice",  priceCents: 15000, stock: 30 },
];

const cart: CartItem[] = [];

// Convert cents to a display string only when showing it to a human
function kes(cents: number): string {
  return "KES " + (cents / 100).toFixed(2);
}

function addToCart(productId: number, quantity: number): void {
  const product = products.find(p => p.id === productId);
  if (!product) {
    console.log(`Product ${productId} not found`);
    return;
  }

  const existing = cart.find(item => item.product.id === productId);
  const alreadyInCart = existing ? existing.quantity : 0;

  if (alreadyInCart + quantity > product.stock) {
    console.log(`Only ${product.stock} ${product.name} in stock`);
    return;
  }

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ product, quantity });
  }
}

function subtotalCents(): number {
  return cart.reduce((sum, item) => sum + item.product.priceCents * item.quantity, 0);
}

function printCart(): void {
  console.log("---- CART ----");
  cart.forEach(item => {
    console.log(`${item.product.name} x${item.quantity} = ${kes(item.product.priceCents * item.quantity)}`);
  });
  const subtotal = subtotalCents();
  const vat = Math.round(subtotal * 0.16); // round once, into whole cents
  console.log(`Subtotal: ${kes(subtotal)}`);
  console.log(`VAT 16%:  ${kes(vat)}`);
  console.log(`Total:    ${kes(subtotal + vat)}`);
}

addToCart(1, 2);   // Milk x2
addToCart(2, 1);   // Bread x1
addToCart(1, 3);   // Milk again, now x5
addToCart(3, 10);  // rejected: only 8 Sugar
addToCart(99, 1);  // doesn't exist
printCart();