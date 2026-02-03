import API from "./api";

/* AUTH */
export const registerUser = (data) =>
  API.post("/auth/register", data);

export const loginUser = (data) =>
  API.post("/auth/login", data);

/* PRODUCTS */
export const getProducts = () =>
  API.get("/products");

/* CART */
export const addToCart = (productId) =>
  API.post("/cart", { productId, quantity: 1 });

export const getCart = () =>
  API.get("/cart");

export const updateCartItem = (cartId, quantity) =>
  API.put(`/cart/${cartId}`, { quantity });

export const deleteCartItem = (cartId) =>
  API.delete(`/cart/${cartId}`);
