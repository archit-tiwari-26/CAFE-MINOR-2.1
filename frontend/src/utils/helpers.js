export function formatPrice(price) {
  const value = Number(price) || 0;
  return `₹${value.toFixed(2)}`;
}

export function formatTime(date) {
  return new Date(date).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function isAfter3PM() {
  return new Date().getHours() >= 15;
}

export function calculateDiscount(
  price,
  stock,
  maxStock,
  discountPercent,
  minStockPercent
) {
  if (!isAfter3PM()) return 0;

  const stockPercent = (stock / maxStock) * 100;

  if (stockPercent > minStockPercent) {
    return discountPercent;
  }

  return 0;
}

export function generateTokenNumber() {
  return `T${Date.now().toString().slice(-4)}`;
}