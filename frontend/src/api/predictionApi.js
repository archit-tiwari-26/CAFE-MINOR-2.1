import { API_BASE_URL } from "../utils/constants";

function authHeaders() {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function fetchPredictions() {
  const res = await fetch(`${API_BASE_URL}/predictions`, {
    headers: authHeaders(),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch predictions");
  }

  return res.json();
}