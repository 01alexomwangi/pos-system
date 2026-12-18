import express from "express";
// import { products } from "./products";
import { Product } from "./types";
import { pool } from "./db";
// import { Product } from "./types";     1st One

const app = express();
app.use(express.json());
const PORT = 3000;

// app.get("/products", (req, res) => {     1st One
//   res.json(products);
// });
app.get("/products", async (req, res) => {
  try {
    const result = await pool.query<Product>(
      'SELECT id, name, price_cents AS "priceCents", stock FROM products ORDER BY id'
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load products" });
  }
});

// app.get("/products/:id", (req, res) => {
//   const id = Number(req.params.id);
//   const product = products.find(p => p.id === id);

//   if (!product) {
//     res.status(404).json({ error: `Product ${id} not found` });
//     return;
//   }

//   res.json(product);
// });
app.get("/products/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    res.status(400).json({ error: "id must be a whole number" });
    return;
  }

  try {
    const result = await pool.query<Product>(
      'SELECT id, name, price_cents AS "priceCents", stock FROM products WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: `Product ${id} not found` });
      return;
    }
    

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not load product" });
  }
});


// app.post("/products", (req, res) => {
//   const { name, priceCents, stock } = req.body;

//   if (typeof name !== "string" || name.trim() === "") {
//     res.status(400).json({ error: "name is required" });
//     return;
//   }
//   if (!Number.isInteger(priceCents) || priceCents <= 0) {
//     res.status(400).json({ error: "priceCents must be a positive whole number" });
//     return;
//   }
//   if (!Number.isInteger(stock) || stock < 0) {
//     res.status(400).json({ error: "stock must be a whole number, 0 or more" });
//     return;
//   }

//   const newProduct: Product = {
//     id: Math.max(...products.map(p => p.id)) + 1,
//     name: name.trim(),
//     priceCents,
//     stock,
//   };

//   products.push(newProduct);
//   res.status(201).json(newProduct);
// });
app.post("/products", async (req, res) => {
  const { name, priceCents, stock } = req.body;

  if (typeof name !== "string" || name.trim() === "") {
    res.status(400).json({ error: "name is required" });
    return;
  }
  if (!Number.isInteger(priceCents) || priceCents <= 0) {
    res.status(400).json({ error: "priceCents must be a positive whole number" });
    return;
  }
  if (!Number.isInteger(stock) || stock < 0) {
    res.status(400).json({ error: "stock must be a whole number, 0 or more" });
    return;
  }

  try {
    const result = await pool.query<Product>(
      `INSERT INTO products (name, price_cents, stock)
       VALUES ($1, $2, $3)
       RETURNING id, name, price_cents AS "priceCents", stock`,
      [name.trim(), priceCents, stock]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not create product" });
  }
});

interface OrderItemInput {
  productId: number;
  quantity: number;
}

app.post("/orders", async (req, res) => {
  const items: OrderItemInput[] = req.body?.items;

  if (!Array.isArray(items) || items.length === 0) {
    res.status(400).json({ error: "items must be a non-empty array" });
    return;
  }

  for (const item of items) {
    if (!Number.isInteger(item?.productId) || item.productId <= 0) {
      res.status(400).json({ error: "each item needs a positive whole productId" });
      return;
    }
    if (!Number.isInteger(item?.quantity) || item.quantity <= 0) {
      res.status(400).json({ error: "each item needs a positive whole quantity" });
      return;
    }
  }

  const ids = items.map(i => i.productId);
  if (new Set(ids).size !== ids.length) {
    res.status(400).json({ error: "each product may appear only once" });
    return;
  }

  res.json({ message: "request is valid", items });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});








