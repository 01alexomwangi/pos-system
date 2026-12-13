import { pool } from "./db";

async function main() {
  const result = await pool.query(
    "SELECT id, name, price_cents, stock FROM products ORDER BY id"
  );
  console.log(result.rows);
  await pool.end();
}

main();