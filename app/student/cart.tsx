/**
 * Student – Cart Screen (FINAL)
 * Path: app/student/cart.tsx
 *
 * Responsibilities:
 * - Show all cart items
 * - Increase / decrease quantity
 * - Remove item
 * - Show total
 * - Navigate to checkout
 */

import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";

import BackButton from "../../components/BackButton";
import { useCartStore } from "../store/cartStore";

export default function CartScreen() {
  const router = useRouter();

  /* ---------------- CART STORE ---------------- */
  const cart = useCartStore((s) => s.cart);
  const increaseQty = useCartStore((s) => s.increaseQty);
  const decreaseQty = useCartStore((s) => s.decreaseQty);
  const removeFromCart = useCartStore((s) => s.removeFromCart);

  const total = cart.reduce(
    (sum, i) => sum + i.price * i.qty,
    0
  );

  /* ---------------- EMPTY CART ---------------- */
  if (cart.length === 0) {
    return (
      <View style={[styles.container, styles.center]}>
        <BackButton />

        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.emptySub}>
          Add items to place an order
        </Text>
      </View>
    );
  }

  /* ---------------- UI ---------------- */
  return (
    <View style={styles.container}>
      <BackButton />
      <Text style={styles.title}>Your Cart</Text>

      <FlatList
        data={cart}
        keyExtractor={(item) => `${item.id}-${item.type}`}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 160 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* ITEM INFO */}
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.sub}>
                ₹{item.price} × {item.qty}
              </Text>
            </View>

            {/* QUANTITY CONTROLS */}
            <View style={styles.qtyRow}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() =>
                  decreaseQty(item.id, item.type)
                }
              >
                <Text style={styles.qtyTxt}>−</Text>
              </TouchableOpacity>

              <Text style={styles.qty}>{item.qty}</Text>

              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() =>
                  increaseQty(item.id, item.type)
                }
              >
                <Text style={styles.qtyTxt}>+</Text>
              </TouchableOpacity>
            </View>

            {/* REMOVE */}
            <TouchableOpacity
              onPress={() =>
                removeFromCart(item.id, item.type)
              }
            >
              <Text style={styles.remove}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* ---------------- BOTTOM BAR ---------------- */}
      <View style={styles.bottom}>
        <Text style={styles.total}>
          Total: ₹{total}
        </Text>

        <TouchableOpacity
          style={styles.payBtn}
          onPress={() =>
            router.push("/student/checkout")
          }
        >
          <Text style={styles.payTxt}>
            Proceed to Checkout
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E9DEC4",
    padding: 20,
  },

  center: {
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#003B3B",
    marginBottom: 10,
  },

  /* EMPTY */
  emptyTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#003B3B",
    marginTop: 10,
  },

  emptySub: {
    marginTop: 6,
    opacity: 0.6,
  },

  /* CARD */
  card: {
    backgroundColor: "white",
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
  },

  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#003B3B",
  },

  sub: {
    fontSize: 13,
    color: "#555",
    marginTop: 4,
  },

  /* QTY */
  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#C8D3D3",
    alignItems: "center",
    justifyContent: "center",
  },

  qtyTxt: {
    fontSize: 18,
    fontWeight: "800",
    color: "#003B3B",
  },

  qty: {
    marginHorizontal: 12,
    fontSize: 16,
    fontWeight: "700",
  },

  remove: {
    marginTop: 8,
    color: "#651422",
    fontWeight: "700",
    fontSize: 13,
  },

  /* BOTTOM */
  bottom: {
    position: "absolute",
    left: 20,
    right: 20,
    bottom: 20,
    backgroundColor: "white",
    borderRadius: 16,
    padding: 16,
    elevation: 6,
  },

  total: {
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 10,
    color: "#003B3B",
  },

  payBtn: {
    backgroundColor: "#007A7A",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  payTxt: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },
});
