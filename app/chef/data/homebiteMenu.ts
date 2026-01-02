// ======================================================
// GLOBAL STORAGE – HOMEBITE MENU
// Single source of truth for Chef & Student sides
// ======================================================

export type MealType = "lunch" | "dinner";
export type WeekDay =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

// -------------------- TYPES --------------------

export type TodayDish = {
  name: string;
  price: number;
  veg: boolean;
  image?: string;
};

export type WeeklyMenuDay = {
  lunch: string[];
  dinner: string[];
};

export type HomebiteMenuType = {
  todayMenu: {
    lunch: TodayDish[];
    dinner: TodayDish[];
  };
  weeklyMenu: Record<WeekDay, WeeklyMenuDay>;
};

// -------------------- DATA --------------------

export const homebiteMenu: HomebiteMenuType = {
  todayMenu: {
    lunch: [
      { name: "Dal Tadka", price: 40, veg: true },
      { name: "Paneer Masala", price: 70, veg: true },
    ],
    dinner: [
      { name: "Roti", price: 8, veg: true },
      { name: "Veg Biryani", price: 80, veg: true },
    ],
  },

  weeklyMenu: {
    Monday: {
      lunch: ["Roti", "Sabji", "Dal", "Rice"],
      dinner: ["Roti", "Paneer Masala", "Rice"],
    },
    Tuesday: {
      lunch: ["Paratha", "Aloo Sabji", "Curd"],
      dinner: ["Roti", "Chole"],
    },
    Wednesday: {
      lunch: ["Paneer", "Dal", "Rice"],
      dinner: ["Roti", "Mix Veg"],
    },
    Thursday: {
      lunch: ["Khichdi", "Sabji", "Salad"],
      dinner: ["Roti", "Dal Fry"],
    },
    Friday: {
      lunch: ["Chole", "Rice"],
      dinner: ["Roti", "Jeera Rice"],
    },
    Saturday: {
      lunch: ["Veg Pulao", "Raita"],
      dinner: ["Roti", "Paneer Curry"],
    },
    Sunday: {
      lunch: ["Special Meal", "Sweet"],
      dinner: ["Special Dinner Thali"],
    },
  },
};

// -------------------- UPDATE HELPERS --------------------

export function updateTodayMenu(
  type: MealType,
  updatedList: TodayDish[]
) {
  homebiteMenu.todayMenu[type] = updatedList;
}

export function updateWeeklyMenu(
  day: WeekDay,
  type: MealType,
  updatedList: string[]
) {
  homebiteMenu.weeklyMenu[day][type] = updatedList;
}
