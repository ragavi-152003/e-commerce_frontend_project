const BASE_URL = "http://127.0.0.1:8000/api";

/* ================= PRODUCTS LIST ================= */
export const getProducts = async () => {
  const res = await fetch(`${BASE_URL}/products/`);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
};

/* ================= SINGLE PRODUCT ================= */
export const getProduct = async (id) => {
  const res = await fetch(`${BASE_URL}/products/${id}/`);
  if (!res.ok) throw new Error("Failed to fetch product");
  return res.json();
};

/* ================= PLACE ORDER ================= */
export const placeOrder = async (orderData) => {
  const res = await fetch(`${BASE_URL}/orders/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(orderData),
  });

  if (!res.ok) {
    const err = await res.json();
    console.error("Order API Error:", err);
    throw new Error("Order failed");
  }

  return res.json();
};

/* ================= GET ORDERS ================= */
export const getOrders = async () => {
  const res = await fetch(`${BASE_URL}/orders/`);
  if (!res.ok) throw new Error("Failed to fetch orders");
  return res.json();
};
