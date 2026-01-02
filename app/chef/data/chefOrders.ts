// ======================================================
// CHEF ORDERS – SHARED WITH STUDENT SIDE
// AsyncStorage based (NO BACKEND)
// ======================================================

import AsyncStorage from "@react-native-async-storage/async-storage";

// -----------------------------
// TYPES (SHARED)
// -----------------------------

export interface OrderItem {
  name: string;
  qty: number;
  price: number;
}

export type OrderStatus =
  | "pending"
  | "accepted"
  | "cooking"
  | "ready"
  | "delivered"
  | "rejected";

export interface ChefOrder {
  id: number;
  customerName: string;
  phone: string;
  address: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  time: string;
}

// -----------------------------
// STORAGE KEY
// -----------------------------

const STORAGE_KEY = "GHARSE_ORDERS";

// -----------------------------
// HELPERS
// -----------------------------

const getStoredOrders = async (): Promise<ChefOrder[]> => {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
};

const saveOrders = async (orders: ChefOrder[]) => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
};

// -----------------------------
// READ
// -----------------------------

export const getOrders = async (): Promise<ChefOrder[]> => {
  return await getStoredOrders();
};

export const getOrderById = async (
  id: number
): Promise<ChefOrder | null> => {
  const orders = await getStoredOrders();
  return orders.find((o) => o.id === id) ?? null;
};

// -----------------------------
// WRITE
// -----------------------------

export const updateOrderStatus = async (
  id: number,
  newStatus: OrderStatus
): Promise<void> => {
  const orders = await getStoredOrders();

  const updated = orders.map((o) =>
    o.id === id ? { ...o, status: newStatus } : o
  );

  await saveOrders(updated);
};

export const addOrder = async (
  order: Omit<ChefOrder, "id" | "time" | "status">
): Promise<void> => {
  const orders = await getStoredOrders();

  const nextId =
    orders.length === 0
      ? 1
      : Math.max(...orders.map((o) => o.id)) + 1;

  const newOrder: ChefOrder = {
    ...order,
    id: nextId,
    status: "pending",
    time: "Just now",
  };

  await saveOrders([newOrder, ...orders]);
};
