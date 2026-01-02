// 📂 gharse-app/api/api.ts

import axios from "axios";

export const BASE_URL = "http://127.0.0.1:8000/api";

// Create axios instance
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// AUTH TOKEN HANDLING (optional if you add login later)
export const setAuthToken = (token: string | null) => {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Token ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
};

// -------------------------------
// 🔥 RESTAURANTS
// -------------------------------
export const fetchRestaurants = () => api.get("/restaurants/");

// Create Restaurant (for Chef)
export const createRestaurant = (payload: {
  name: string;
  description?: string;
  image?: string;
  address?: string;
}) => api.post("/restaurants/", payload);

// Weekly Menu
export const fetchWeeklyMenu = (restaurantId: number) =>
  api.get(`/weekly-menu/?restaurant=${restaurantId}`);

// Today Menu
export const fetchTodayMenu = (restaurantId: number) =>
  api.get(`/today-menu/?restaurant=${restaurantId}`);

// -------------------------------
// 🔥 SUBSCRIPTION PLANS
// -------------------------------
export const fetchPlans = (restaurantId: number) =>
  api.get(`/plans/?restaurant=${restaurantId}`);

// -------------------------------
// 🔥 ACTIVE SUBSCRIPTION
// -------------------------------
export const fetchActiveSubscription = (userId: number) =>
  api.get(`/active-subscriptions/?user=${userId}`);

// -------------------------------
// 🔥 ORDERS
// -------------------------------
export const fetchOrders = (userId: number) =>
  api.get(`/orders/?user=${userId}`);

// -------------------------------
// 🔥 ORDER TRACKING
// -------------------------------
export const fetchTracking = (orderId: number) =>
  api.get(`/tracking/?order=${orderId}`);

export default api;
