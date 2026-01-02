// 📂 app/chef/data/chefMenu.ts
// ======================================================
// CHEF MENU STORE (PERSISTENT)
// • No default dishes
// • Uses AsyncStorage
// • Data survives refresh / reload
// • Chef side only
// ======================================================

import AsyncStorage from "@react-native-async-storage/async-storage";

// -----------------------------
// TYPES
// -----------------------------

export type MealCategory = "Breakfast" | "Lunch" | "Dinner";

export interface Dish {
  id: number;
  name: string;
  description: string;
  price: number;
  category: MealCategory;
  image: string;
  veg: boolean;
  todaySpecial: boolean;
}

// -----------------------------
// STORAGE KEY
// -----------------------------

const STORAGE_KEY = "CHEF_DISHES";

// -----------------------------
// READ HELPERS
// -----------------------------

/**
 * Get all chef dishes
 * Used in:
 * - chef/menu/dishes.tsx
 * - chef/menu/[id].tsx
 */
export const getDishes = async (): Promise<Dish[]> => {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
};

/**
 * Get single dish by id
 */
export const getDishById = async (
  id: number
): Promise<Dish | undefined> => {
  const dishes = await getDishes();
  return dishes.find((d) => d.id === id);
};

// -----------------------------
// WRITE HELPERS
// -----------------------------

/**
 * Add new dish
 * Used in: chef/menu/add.tsx
 */
export const addDish = async (
  dish: Omit<Dish, "id">
): Promise<void> => {
  const dishes = await getDishes();

  const nextId =
    dishes.length === 0
      ? 1
      : Math.max(...dishes.map((d) => d.id)) + 1;

  const updated = [
    { ...dish, id: nextId },
    ...dishes,
  ];

  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );
};

/**
 * Update existing dish
 */
export const updateDish = async (
  id: number,
  updated: Partial<Dish>
): Promise<void> => {
  const dishes = await getDishes();

  const newList = dishes.map((d) =>
    d.id === id ? { ...d, ...updated } : d
  );

  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(newList)
  );
};

/**
 * Delete dish
 */
export const deleteDish = async (
  id: number
): Promise<void> => {
  const dishes = await getDishes();
  const filtered = dishes.filter((d) => d.id !== id);

  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(filtered)
  );
};
