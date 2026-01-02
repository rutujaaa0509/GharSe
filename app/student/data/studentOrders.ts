import { addOrder } from "../../chef/data/chefOrders";
import { OrderItem } from "../../chef/data/chefOrders";

export interface StudentOrderInput {
  customerName: string;
  phone: string;
  address: string;
  items: OrderItem[];
  total: number;
}

export const placeOrder = async (
  order: StudentOrderInput
): Promise<void> => {
  await addOrder(order);
};
