import { pool } from "./db";

const simulateFailure = true;  //true and false experimentation

async function main() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("UPDATE products SET stock = stock - 2 WHERE id = 1");

    const check = await client.query("SELECT stock FROM products WHERE id = 1");
    console.log("Inside transaction, Milk stock:", check.rows[0].stock);

    if (simulateFailure) throw new Error("Simulated crash");

    await client.query("COMMIT");
    console.log("Committed");
  } catch (err) {
    await client.query("ROLLBACK");
    console.log("Rolled back because:", (err as Error).message);
  } finally {
    client.release();
    await pool.end();
  }
}

main();


