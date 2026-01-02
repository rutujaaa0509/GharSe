// app/data/globalOrders.ts

export type OrderType = {
  orderId: string;
  restaurantId: string;
  restaurantName: string;
  mealType: string; // lunch/dinner
  items: any[];
  total: number;
  date: string;
  status: string;
};

// ⭐ Orders visible to Chef (HomeBite only)
export const globalOrders: any[] = [];
