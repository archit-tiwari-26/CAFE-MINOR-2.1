export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5050/api";

export const SOCKET_URL =
  import.meta.env.VITE_SOCKET_URL || "http://localhost:5050";

export const ROLES = {
  ADMIN: "admin",
  STUDENT: "student",
};

export const ORDER_STATUS = {
  PENDING: "pending",
  READY: "ready",
  COLLECTED: "collected",
  CANCELLED: "cancelled",
};