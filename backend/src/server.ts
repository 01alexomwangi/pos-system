import express from "express";
import { products } from "./products";

const app = express();
const PORT = 3000;

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    res.status(404).json({ error: `Product ${id} not found` });
    return;
  }

  res.json(product);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
