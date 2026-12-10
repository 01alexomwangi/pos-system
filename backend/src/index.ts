import { cart, addToCart, removeFromCart, subtotalCents } from "./cart";
import { kes } from "./format";

addToCart(1, 2);
addToCart(2, 1);
addToCart(3, 10);
removeFromCart(2);

console.log("Subtotal:", kes(subtotalCents()));
console.log("Lines in cart:", cart.length);