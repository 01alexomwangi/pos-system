import { cart, addToCart, subtotalCents, checkout } from "./cart";
import { products } from "./products";
import { kes } from "./format";

addToCart(1, 2);   // Milk x2
addToCart(2, 3);   // Bread x3

console.log("Subtotal:", kes(subtotalCents()));
console.log("Lines in cart before:", cart.length);

checkout();

console.log("Lines in cart after:", cart.length);
console.log(products);