import { API_BASE_URL } from "../utils/constants";

function authHeaders() {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}


/* -----------------------------
   FETCH MENU ITEMS
   GET /api/items
------------------------------ */

export async function fetchMenu() {

  const res = await fetch(`${API_BASE_URL}/items`, {
    headers: authHeaders(),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch menu");
  }

  return res.json();

}


/* -----------------------------
   ADD MENU ITEM
   POST /api/items
------------------------------ */

export async function addMenuItem(data) {

  const res = await fetch(`${API_BASE_URL}/items`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Failed to add item");
  }

  return res.json();

}


/* -----------------------------
   UPDATE PRICE
   PUT /api/items/price/:id
------------------------------ */

export async function updatePrice(id, price) {

  const res = await fetch(`${API_BASE_URL}/items/price/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify({ price }),
  });

  if (!res.ok) {
    throw new Error("Failed to update price");
  }

  return res.json();

}


/* -----------------------------
   UPDATE STOCK
   PUT /api/items/stock/:id
------------------------------ */

export async function updateStock(id, stock) {

  const res = await fetch(`${API_BASE_URL}/items/stock/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify({ stock }),
  });

  if (!res.ok) {
    throw new Error("Failed to update stock");
  }

  return res.json();

}


/* -----------------------------
   DELETE ITEM
   DELETE /api/items/:id
------------------------------ */

export async function deleteItem(id) {

  const res = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });

  if (!res.ok) {
    throw new Error("Failed to delete item");
  }

  return res.json();

}