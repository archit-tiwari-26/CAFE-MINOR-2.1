import pool from "../config/db.js";
import redis from "../config/redis.js";
import { io } from "../server.js";


// Add new item
export const addItem = async (req, res) => {
  try {
    const { name, price, initial_stock } = req.body;

    const item = await pool.query(
      `INSERT INTO items (name, price, initial_stock, current_stock)
       VALUES ($1,$2,$3,$3)
       RETURNING *`,
      [name, price, initial_stock]
    );

    await redis.del("menu");

    // 🔴 Real-time event
    io.emit("itemAdded", item.rows[0]);

    res.json(item.rows[0]);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// View all items (Student Menu)
export const getItems = async (req, res) => {
  try {

    const cachedMenu = await redis.get("menu");

    if (cachedMenu) {
      console.log("Serving menu from Redis cache");
      return res.json(JSON.parse(cachedMenu));
    }

    const items = await pool.query(`
      SELECT 
        id,
        name,
        price,
        current_stock,
        CASE 
          WHEN current_stock > 0 THEN true
          ELSE false
        END AS available
      FROM items
      ORDER BY created_at DESC
    `);

    const menu = items.rows;

    await redis.set("menu", JSON.stringify(menu), "EX", 60);

    res.json(menu);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// Update price
export const updatePrice = async (req, res) => {
  try {
    const { id } = req.params;
    const { price } = req.body;

    const item = await pool.query(
      "UPDATE items SET price=$1 WHERE id=$2 RETURNING *",
      [price, id]
    );

    await redis.del("menu");

    // 🔴 Real-time price update
    io.emit("priceUpdated", item.rows[0]);

    res.json(item.rows[0]);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// Update stock
export const updateStock = async (req, res) => {
  try {
    const { id } = req.params;
    const { stock } = req.body;

    const item = await pool.query(
      "UPDATE items SET current_stock=$1 WHERE id=$2 RETURNING *",
      [stock, id]
    );

    await redis.del("menu");

    // 🔴 Real-time stock update
    io.emit("stockUpdated", item.rows[0]);

    // 🔴 Item sold out event
    if (item.rows[0].current_stock === 0) {
      io.emit("itemSoldOut", item.rows[0]);
    }

    res.json(item.rows[0]);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



// Delete item
export const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM items WHERE id=$1", [id]);

    await redis.del("menu");

    // 🔴 Real-time deletion event
    io.emit("itemDeleted", { id });

    res.json({ message: "Item deleted" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};