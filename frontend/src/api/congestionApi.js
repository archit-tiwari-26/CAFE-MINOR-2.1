import { API_BASE_URL } from "../utils/constants";

function authHeaders() {

  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

}


/* -----------------------------
   FETCH SETTINGS
------------------------------ */

export async function fetchCongestionSettings() {

  const res = await fetch(
    `${API_BASE_URL}/congestion-settings`,
    { headers: authHeaders() }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch congestion settings");
  }

  return res.json();
}



/* -----------------------------
   UPDATE SETTINGS
------------------------------ */

export async function updateCongestionSettings(data) {

  const res = await fetch(
    `${API_BASE_URL}/congestion-settings`,
    {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify(data)
    }
  );

  if (!res.ok) {
    throw new Error("Failed to update congestion settings");
  }

  return res.json();
}