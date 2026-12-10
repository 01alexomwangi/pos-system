export interface Product {
  id: number;
  name: string;
  priceCents: number;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}