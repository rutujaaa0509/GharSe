// app/data/globalSubscriptions.ts

export type SubscriptionType = {
  subscriptionId: string;
  restaurantId: string;
  restaurantName: string;
  planName: string;
  planType: string;
  price: number;
  startDate: string;
  status: string;
};

// ⭐ Global subscription list (chef side)
export const globalSubscriptions: SubscriptionType[] = [];
