import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import BackButton from "../../components/BackButton";

export type OrderHistoryItem = {
  id: string;
  restaurantId: string;
  restaurantName: string;
  items: {
    name: string;
    qty: number;
    price: number;
  }[];
  total: number;
  createdAt: string;
  status: "placed" | "preparing" | "delivered";
  eta: string;
};

const STORAGE_KEY = "STUDENT_ORDERS";

export default function OrderHistory() {
  const [orders, setOrders] = useState<OrderHistoryItem[]>([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        setOrders(JSON.parse(raw).reverse()); // latest on top
      }
    } catch (e) {
      console.log("Failed to load orders", e);
    }
  };

  return (
    <View style={styles.container}>
      <BackButton />
      <Text style={styles.title}>Order History</Text>

      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.empty}>No orders placed yet</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.rowBetween}>
              <Text style={styles.restaurant}>
                {item.restaurantName}
              </Text>
              <Text style={styles.total}>₹{item.total}</Text>
            </View>

            <Text style={styles.meta}>
              Order ID: {item.id}
            </Text>

            <Text style={styles.meta}>
              {new Date(item.createdAt).toLocaleString()}
            </Text>

            <View style={styles.itemsBox}>
              {item.items.map((i, idx) => (
                <Text key={idx} style={styles.item}>
                  {i.qty} × {i.name}
                </Text>
              ))}
            </View>

            <View style={styles.rowBetween}>
              <Text style={styles.status}>
                Status: {item.status}
              </Text>
              <Text style={styles.eta}>
                ETA: {item.eta}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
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
    fontSize: 26,
    fontWeight: "800",
    color: "#003B3B",
    marginBottom: 14,
  },

  empty: {
    marginTop: 60,
    textAlign: "center",
    opacity: 0.6,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },

  restaurant: {
    fontSize: 16,
    fontWeight: "800",
    color: "#003B3B",
  },

  total: {
    fontSize: 16,
    fontWeight: "800",
    color: "#651422",
  },

  meta: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 4,
  },

  itemsBox: {
    marginTop: 10,
    marginBottom: 10,
  },

  item: {
    fontSize: 14,
    color: "#003B3B",
  },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  status: {
    fontWeight: "700",
    color: "#007A7A",
  },

  eta: {
    fontWeight: "700",
    color: "#5E6D6D",
  },
});
