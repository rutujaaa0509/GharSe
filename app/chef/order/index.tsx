// 📂 app/chef/order/index.tsx

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { getOrders } from "../data/chefOrders";
import BackButton from "../../components/BackButton";

export default function ChefOrders() {
  const router = useRouter();
  const orders = getOrders();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "#ff9800";
      case "accepted":
        return "#2196f3";
      case "cooking":
        return "#7b1fa2";
      case "ready":
        return "#4caf50";
      case "delivered":
        return "#2ecc71";
      case "rejected":
        return "#e53935";
      default:
        return "#555";
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Orders</Text>
      <Text style={styles.subtitle}>Manage customer orders easily 📦</Text>

      {orders.map((order) => (
        <TouchableOpacity
          key={order.id}
          style={styles.orderCard}
          onPress={() => router.push(`./order/${order.id}`)}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.customerName}>{order.customerName}</Text>

            <Text style={styles.address} numberOfLines={1}>
              📍 {order.address}
            </Text>

            <Text style={styles.time}>{order.time}</Text>
          </View>

          <View style={styles.rightBox}>
            <Text
              style={[
                styles.status,
                { backgroundColor: getStatusColor(order.status) },
              ]}
            >
              {order.status.toUpperCase()}
            </Text>

            <Text style={styles.total}>₹{order.total}</Text>
          </View>
        </TouchableOpacity>
      ))}

      {orders.length === 0 && (
        <Text style={styles.noOrders}>No orders right now 😊</Text>
      )}

      <View style={{ height: 50 }} />
    </ScrollView>
  );
}

// ---------------------- STYLES ----------------------

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#E65100",
  },

  subtitle: {
    color: "#777",
    marginBottom: 20,
    fontSize: 14,
  },

  orderCard: {
    backgroundColor: "#fff8f0",
    padding: 15,
    borderRadius: 14,
    elevation: 2,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  customerName: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
  },

  address: {
    color: "#555",
    fontSize: 14,
    marginBottom: 6,
    width: "90%",
  },

  time: {
    color: "#999",
    fontSize: 12,
  },

  rightBox: {
    justifyContent: "space-between",
    alignItems: "flex-end",
  },

  status: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
    marginBottom: 10,
  },

  total: {
    fontSize: 16,
    fontWeight: "800",
    color: "#E65100",
  },

  noOrders: {
    textAlign: "center",
    color: "#aaa",
    marginTop: 40,
    fontSize: 16,
  },
});
