import { API_BASE_URL } from "../utils/constants";

function authHeaders() {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}


/* ===============================
   GET CURRENT DISCOUNT SETTINGS
================================ */

export async function fetchDiscountSettings() {

  const res = await fetch(`${API_BASE_URL}/discounts`, {
    headers: authHeaders(),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch discount settings");
  }

  return res.json();
}


/* ===============================
   UPDATE DISCOUNT SETTINGS
================================ */

export async function updateDiscountSettings(data) {

  const res = await fetch(`${API_BASE_URL}/discounts`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Failed to update discount settings");
  }

  return res.json();
}


/* ===============================
   APPLY DISCOUNT NOW
================================ */

export async function applyDiscountNow() {

  const res = await fetch(`${API_BASE_URL}/discounts/apply-now`, {
    method: "POST",
    headers: authHeaders(),
  });

  if (!res.ok) {
    throw new Error("Failed to apply discount");
  }

  return res.json();
}