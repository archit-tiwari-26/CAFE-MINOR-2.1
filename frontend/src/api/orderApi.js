import { API_BASE_URL } from "../utils/constants";

function authHeaders() {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

// Student/Admin: place order
export async function createOrder(items) {
  const res = await fetch(`${API_BASE_URL}/orders`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ items }),
  });

  const data = await res.json();

  if (!res.ok) {
    console.error("ORDER ERROR:", data);
    throw new Error(data.message || "Failed to create order");
  }

  return data;
}

// Student: get personal order history
export async function fetchMyOrders() {
  const res = await fetch(`${API_BASE_URL}/orders/history`, {
    headers: authHeaders(),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch order history");
  }

  return data;
}

// Admin: get all orders
export async function fetchAdminOrders() {
  const res = await fetch(`${API_BASE_URL}/orders/admin`, {
    headers: authHeaders(),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch admin orders");
  }

  return data;
}

// Admin: get active orders
export async function fetchActiveOrders() {
  const res = await fetch(`${API_BASE_URL}/orders/active`, {
    headers: authHeaders(),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch active orders");
  }

  return data;
}

// Get specific order
export async function fetchOrder(id) {
  const res = await fetch(`${API_BASE_URL}/orders/${id}`, {
    headers: authHeaders(),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch order");
  }

  return data;
}

// Admin: update order status
export async function updateOrderStatus(id, status) {
  const res = await fetch(`${API_BASE_URL}/orders/${id}/status`, {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify({ status }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to update order status");
  }

  return data;
}


export async function fetchOrderDetails(id) {

  const res = await fetch(`${API_BASE_URL}/orders/${id}`, {
    headers: authHeaders()
  });

  if (!res.ok) {
    throw new Error("Failed to fetch order details");
  }

  return res.json();

}