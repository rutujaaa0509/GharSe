// 📍 app/chef/orders.tsx
// Chef Orders Screen
// - Displays orders placed by students
// - Reads shared order data from AsyncStorage
// - No backend (demo-safe)
// - Read-only view for evaluation

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import BackButton from "../../components/BackButton";

type Order = {
  id: string;
  items: any[];
  total: number;
  status: string;
  paymentMethod: string;
  eta?: string;
  createdAt: string;
};

export default function ChefOrders() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const stored = await AsyncStorage.getItem("orders");
    const parsed = stored ? JSON.parse(stored) : [];
    setOrders(parsed);
  };

  return (
    <ScrollView style={styles.container}>
      <BackButton />

      <Text style={styles.title}>Student Orders</Text>

      {orders.length === 0 && (
        <Text style={styles.empty}>
          No orders placed yet
        </Text>
      )}

      {orders.map((order) => (
        <View key={order.id} style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.orderId}>
              Order #{order.id.slice(-5)}
            </Text>
            <Text style={styles.status}>
              {order.status}
            </Text>
          </View>

          <Text style={styles.meta}>
            Payment: {order.paymentMethod}
          </Text>

          <Text style={styles.meta}>
            Items: {order.items.length}
          </Text>

          <Text style={styles.total}>
            ₹{order.total}
          </Text>

          <Text style={styles.time}>
            {new Date(order.createdAt).toLocaleString()}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F4EF",
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#003B3B",
    marginBottom: 20,
  },

  empty: {
    textAlign: "center",
    opacity: 0.6,
    marginTop: 40,
  },

  card: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },

  orderId: {
    fontSize: 16,
    fontWeight: "800",
    color: "#003B3B",
  },

  status: {
    fontSize: 12,
    fontWeight: "700",
    color: "#007A7A",
    textTransform: "uppercase",
  },

  meta: {
    fontSize: 13,
    opacity: 0.7,
    marginTop: 4,
  },

  total: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: "800",
    color: "#003B3B",
  },

  time: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 4,
  },
});
