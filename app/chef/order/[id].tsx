/**
 * Chef – Order Details Screen
 * Path: app/chef/order/[id].tsx
 *
 * Purpose:
 * - View full order details
 * - Update order status step-by-step
 * - Reject order if needed
 * - Call customer directly
 *
 * NOTE:
 * This is chef-only logic.
 * Student side only READS order status.
 */

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
  Alert,
} from "react-native";

import { useLocalSearchParams } from "expo-router";
import BackButton from "../../../components/BackButton";
import { getOrderById, updateOrderStatus } from "../data/chefOrders";
import type { ChefOrder } from "../data/chefOrders";

/* ---------------- COMPONENT ---------------- */

export default function OrderDetails() {
  const { id } = useLocalSearchParams();
  const orderId = Number(id);

  const initialOrder = getOrderById(orderId);
  const [order, setOrder] = useState<ChefOrder | null>(initialOrder);

  if (!order) {
    return (
      <View style={styles.center}>
        <BackButton />
        <Text style={styles.notFound}>Order not found</Text>
      </View>
    );
  }

  /* ---------- STATUS FLOW ---------- */

  const flow: ChefOrder["status"][] = [
    "pending",
    "accepted",
    "cooking",
    "ready",
    "delivered",
  ];

  const label: Record<ChefOrder["status"], string> = {
    pending: "Pending",
    accepted: "Accepted",
    cooking: "Cooking",
    ready: "Ready",
    delivered: "Delivered",
    rejected: "Rejected",
  };

  const color: Record<ChefOrder["status"], string> = {
    pending: "#C8D3D3",
    accepted: "#4F8CCB",
    cooking: "#9C6EC9",
    ready: "#66BB6A",
    delivered: "#2ECC71",
    rejected: "#C62828",
  };

  /* ---------- ACTIONS ---------- */

  const moveForward = () => {
    const idx = flow.indexOf(order.status);
    if (idx < flow.length - 1) {
      const nextStatus = flow[idx + 1];
      updateOrderStatus(order.id, nextStatus);
      setOrder({ ...order, status: nextStatus });
    }
  };

  const rejectOrder = () => {
    Alert.alert(
      "Reject Order",
      "Are you sure you want to reject this order?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reject",
          style: "destructive",
          onPress: () => {
            updateOrderStatus(order.id, "rejected");
            setOrder({ ...order, status: "rejected" });
          },
        },
      ]
    );
  };

  const callCustomer = () => {
    Linking.openURL(`tel:${order.phone}`);
  };

  /* ---------------- UI ---------------- */

  return (
    <ScrollView style={styles.container}>
      <BackButton />

      <Text style={styles.title}>Order #{order.id}</Text>

      {/* CUSTOMER DETAILS */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Customer</Text>

        <Text style={styles.line}>Name: {order.customerName}</Text>
        <Text style={styles.line}>Phone: {order.phone}</Text>
        <Text style={styles.line}>Address: {order.address}</Text>

        <TouchableOpacity style={styles.callBtn} onPress={callCustomer}>
          <Text style={styles.callText}>Call Customer</Text>
        </TouchableOpacity>
      </View>

      {/* ORDER ITEMS */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Items</Text>

        {order.items.map((item, idx) => (
          <View key={idx} style={styles.itemRow}>
            <Text style={styles.itemName}>
              {item.qty} × {item.name}
            </Text>
            <Text style={styles.itemPrice}>
              ₹{item.qty * item.price}
            </Text>
          </View>
        ))}

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>₹{order.total}</Text>
        </View>
      </View>

      {/* STATUS TRACKER */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Order Status</Text>

        {flow.map((step) => {
          const active =
            flow.indexOf(step) <= flow.indexOf(order.status);

          return (
            <View key={step} style={styles.statusRow}>
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: active ? color[step] : "#AEBFC1" },
                ]}
              />
              <Text
                style={[
                  styles.statusText,
                  { color: active ? color[step] : "#7F8C8D" },
                ]}
              >
                {label[step]}
              </Text>
            </View>
          );
        })}

        {order.status === "rejected" && (
          <Text style={styles.rejectedText}>
            This order was rejected
          </Text>
        )}
      </View>

      {/* ACTION BUTTONS */}
      {order.status !== "delivered" &&
        order.status !== "rejected" && (
          <>
            <TouchableOpacity
              style={[styles.actionBtn, styles.rejectBtn]}
              onPress={rejectOrder}
            >
              <Text style={styles.actionText}>Reject Order</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.forwardBtn}
              onPress={moveForward}
            >
              <Text style={styles.forwardText}>Move Forward</Text>
            </TouchableOpacity>
          </>
        )}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#E9DEC4",
    flex: 1,
  },

  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  notFound: {
    marginTop: 20,
    fontSize: 16,
    color: "#003B3B",
  },

  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#003B3B",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "white",
    padding: 18,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#C8D3D3",
    elevation: 3,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#003B3B",
    marginBottom: 12,
  },

  line: {
    fontSize: 15,
    color: "#003B3B",
    opacity: 0.8,
    marginVertical: 3,
  },

  callBtn: {
    backgroundColor: "#4F8CCB",
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 14,
  },

  callText: {
    color: "white",
    fontWeight: "700",
    fontSize: 15,
  },

  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },

  itemName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#003B3B",
  },

  itemPrice: {
    fontSize: 16,
    fontWeight: "800",
    color: "#651422",
  },

  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
    paddingTop: 12,
    borderTopWidth: 1,
    borderColor: "#C8D3D3",
  },

  totalLabel: {
    fontSize: 18,
    fontWeight: "700",
    color: "#003B3B",
  },

  totalValue: {
    fontSize: 18,
    fontWeight: "800",
    color: "#651422",
  },

  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 6,
  },

  statusDot: {
    width: 14,
    height: 14,
    borderRadius: 8,
    marginRight: 12,
  },

  statusText: {
    fontSize: 16,
    fontWeight: "700",
  },

  rejectedText: {
    marginTop: 10,
    fontWeight: "700",
    color: "#C62828",
  },

  actionBtn: {
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 12,
  },

  rejectBtn: {
    backgroundColor: "#C62828",
  },

  actionText: {
    color: "white",
    fontWeight: "800",
    fontSize: 16,
  },

  forwardBtn: {
    backgroundColor: "#651422",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 40,
  },

  forwardText: {
    color: "white",
    fontWeight: "800",
    fontSize: 17,
    letterSpacing: 0.5,
  },
});
