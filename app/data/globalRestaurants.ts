// app/data/globalRestaurants.ts

import { homebiteMenu } from "../chef/data/homebiteMenu";

export const homebiteRestaurant = {
  id: "1",
  name: "HomeBite",
  img: "https://i.ibb.co/61WxY7N/homebite.jpg",
  cuisine: "North Indian",
  rating: 4.6,
  time: "25–30 min",
  priceDay: 110,

  // these are dynamic (chef can edit)
  todayMenu: {
    lunch: homebiteMenu.todayMenu.lunch,
    dinner: homebiteMenu.todayMenu.dinner,
  },

  weeklyMenu: homebiteMenu.weeklyMenu,
};
