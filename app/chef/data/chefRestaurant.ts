// 📂 app/chef/data/chefRestaurant.ts
// ======================================================
// CHEF RESTAURANT PROFILE (LOCAL DEMO STORE)
// Single source of truth for chef profile & restaurant
// Used in:
// - chef/profile.tsx
// - student/restaurant/homebite (read-only)
// ======================================================

// -----------------------------
// TYPES
// -----------------------------

export interface ChefRestaurant {
  id: string;              // 🔑 important for student-side mapping (homebite)
  chefName: string;        // 👩‍🍳 personal identity
  chefBio: string;         // ✨ story / homely touch

  restaurantName: string;
  description: string;
  cuisine: string;

  address: string;
  phone: string;

  openingTime: string;
  closingTime: string;

  image: string;           // restaurant banner
  chefImage: string;       // profile avatar
}

// -----------------------------
// LOCAL IN-MEMORY STORE
// -----------------------------
// NOTE:
// • No backend (demo-safe)
// • Predictable for evaluation
// • Shared meaning across chef & student

let restaurant: ChefRestaurant = {
  id: "homebite",

  chefName: "Chef Vidhya",
  chefBio:
    "I cook homely, nutritious meals just like we make at home. \
Fresh ingredients, no preservatives, and lots of love in every plate.",

  restaurantName: "HomeBite",
  description:
    "HomeBite serves affordable, healthy homemade meals for students and working professionals.",

  cuisine: "Indian • Maharashtrian",

  address: "Hostel Area, Pune",
  phone: "9876543210",

  openingTime: "8:00 AM",
  closingTime: "10:00 PM",

  image: "https://i.ibb.co/XYm2vyf/restaurant.jpg",
  chefImage: "https://i.ibb.co/1JgJyhb/maharashtrian.png",
};

// -----------------------------
// READ HELPERS
// -----------------------------

/**
 * Get chef restaurant profile
 * Used in:
 * - chef/profile.tsx
 * - student/restaurant/[id].tsx (HomeBite only)
 */
export const getRestaurant = (): ChefRestaurant => {
  return restaurant;
};

// -----------------------------
// WRITE HELPERS
// -----------------------------

/**
 * Update chef restaurant profile
 * Used in: chef/profile.tsx
 */
export const updateRestaurant = (
  data: Partial<ChefRestaurant>
): void => {
  restaurant = { ...restaurant, ...data };
};
