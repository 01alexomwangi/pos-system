import { CartItem } from "./types";
import { products } from "./products";

export let cart: CartItem[] = [];

export function addToCart(productId: number, quantity: number): void {
  const product = products.find(p => p.id === productId);
  if (!product) {
    console.log(`Product ${productId} not found`);
    return;
  }

  const existing = cart.find(item => item.product.id === productId);
  const alreadyInCart = existing ? existing.quantity : 0;

  if (alreadyInCart + quantity > product.stock) {
    console.log(`Only ${product.stock - alreadyInCart} more ${product.name} available`);
    return;
  }

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ product, quantity });
  }
}

export function removeFromCart(productId: number): void {
  cart = cart.filter(item => item.product.id !== productId);
}

export function subtotalCents(): number {
  return cart.reduce((sum, item) => sum + item.product.priceCents * item.quantity, 0);
}

export function checkout(): void {
  cart.forEach(item => {
    item.product.stock -= item.quantity;
  });
  cart = [];
}