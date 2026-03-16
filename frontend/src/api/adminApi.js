import { API_BASE_URL } from "../utils/constants";

function authHeaders() {
  const token = localStorage.getItem("token");

  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

// Dashboard summary
export async function getDashboardStats() {
  const res = await fetch(`${API_BASE_URL}/admin/dashboard`, {
    headers: authHeaders(),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch dashboard stats");
  }

  return res.json();
}

// Top selling items analytics
export async function getTopItems() {
  const res = await fetch(`${API_BASE_URL}/admin/top-items`, {
    headers: authHeaders(),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch top items");
  }

  return res.json();
}

// Revenue analytics
export async function getRevenue() {
  const res = await fetch(`${API_BASE_URL}/admin/revenue`, {
    headers: authHeaders(),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch revenue");
  }

  return res.json();
}

// Orders per day analytics
export async function getOrdersPerDay() {
  const res = await fetch(`${API_BASE_URL}/admin/orders-per-day`, {
    headers: authHeaders(),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch order analytics");
  }

  return res.json();
}