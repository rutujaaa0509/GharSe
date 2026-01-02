import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import BackButton from "../../../components/BackButton";

import { RESTAURANTS } from "../../data/restaurants";
import { homebiteRestaurant } from "../../data/globalRestaurants";

export default function OrderSummary() {
  const router = useRouter();
  const { id, type, cart } = useLocalSearchParams();

  const [restaurant, setRestaurant] = useState<any>(null);
  const [cartItems, setCartItems] = useState<Record<string, any>>({});

  // ----------------------------
  // Load restaurant + cart safely
  // ----------------------------
  useEffect(() => {
    let found =
      RESTAURANTS.find((r: any) => String(r.id) === String(id)) || {};

    if (String(id) === "1") {
      found = {
        ...found,
        todayMenu: homebiteRestaurant.todayMenu,
      };
    }

    setRestaurant(found);

    if (cart && typeof cart === "string") {
      try {
        const parsed = JSON.parse(cart);
        setCartItems(parsed && typeof parsed === "object" ? parsed : {});
      } catch {
        setCartItems({});
      }
    } else {
     setCartItems({});
    }
  }, [id, cart]);


  // ----------------------------
  // Calculate total safely
  // ----------------------------
  const calculateTotal = () => {
    return Object.values(cartItems).reduce((sum: number, item: any) => {
      const qty = item?.qty ?? 0;
      const price = item?.price ?? 0;
      return sum + qty * price;
    }, 0);
  };

  if (!restaurant) {
    return (
      <View style={styles.center}>
        <Text>Loading...</Text>
      </View>
    );
  }

  // ----------------------------
  // UI
  // ----------------------------
  return (
    <View style={styles.container}>
      <BackButton />

      <Text style={styles.title}>Order Summary</Text>
      <Text style={styles.sub}>
        {restaurant.name} — {type === "lunch" ? "Lunch" : "Dinner"}
      </Text>

      <ScrollView style={{ marginBottom: 100 }}>
        {Object.entries(cartItems).map(([name, item]: any, index) => {
          if (!item) return null;

          return (
            <View key={index} style={styles.card}>
              <Text style={styles.dishName}>
                {name} × {item.qty}
              </Text>
              <Text style={styles.price}>
                ₹{(item.qty ?? 0) * (item.price ?? 0)}
              </Text>
            </View>
          );
        })}

        <View style={styles.totalCard}>
          <Text style={styles.totalText}>Total Amount</Text>
          <Text style={styles.totalPrice}>₹{calculateTotal()}</Text>
        </View>
      </ScrollView>

      {/* Proceed to Payment */}
      <TouchableOpacity
        style={styles.payBtn}
        onPress={() =>
          router.push({
            pathname: "/student/payment/upi",
            params: {
              id,
              type,
              total: String(calculateTotal()),
              cart: JSON.stringify(cartItems),
            },
          })
        }
      >
        <Text style={styles.payText}>Proceed to Pay</Text>
      </TouchableOpacity>
    </View>
  );
}

// -------------------- STYLES --------------------
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E9DEC4", padding: 15 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#003B3B",
    marginTop: 10,
  },

  sub: {
    fontSize: 14,
    color: "#003B3B",
    opacity: 0.8,
    marginBottom: 20,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 14,
    padding: 15,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    elevation: 2,
  },

  dishName: { fontSize: 16, fontWeight: "700", color: "#003B3B" },
  price: { fontSize: 16, fontWeight: "700", color: "#651422" },

  totalCard: {
    backgroundColor: "white",
    padding: 18,
    borderRadius: 14,
    marginTop: 10,
    elevation: 3,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  totalText: { fontSize: 18, fontWeight: "800", color: "#003B3B" },
  totalPrice: { fontSize: 20, fontWeight: "900", color: "#651422" },

  payBtn: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#FF8C00",
    padding: 18,
    alignItems: "center",
  },

  payText: { color: "white", fontSize: 18, fontWeight: "800" },
});
