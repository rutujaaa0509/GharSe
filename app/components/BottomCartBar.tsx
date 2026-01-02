import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useCartStore } from "../store/cartStore";

export default function BottomCartBar() {
  const router = useRouter();
  const cart = useCartStore((s) => s.cart);

  const itemCount = cart.reduce((n, i) => n + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  if (itemCount === 0) return null;

  return (
    <TouchableOpacity
      style={styles.bar}
      onPress={() => router.push("/student/cart")}
      activeOpacity={0.9}
    >
      <View>
        <Text style={styles.items}>{itemCount} items</Text>
        <Text style={styles.total}>₹{total}</Text>
      </View>
      <Text style={styles.cta}>View Cart</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: "absolute",
    left: 12,
    right: 12,
    bottom: 12,
    backgroundColor: "#007A7A",
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 8,
  },
  items: { color: "white", fontWeight: "700" },
  total: { color: "white", fontWeight: "800", fontSize: 16 },
  cta: { color: "white", fontWeight: "800", fontSize: 16 },
});
