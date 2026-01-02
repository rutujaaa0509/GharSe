import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";

import { useLocalSearchParams, useRouter } from "expo-router";
import BackButton from "../../../components/BackButton";

import { RESTAURANTS } from "../../data/restaurants";
import { homebiteRestaurant } from "../../data/globalRestaurants";

export default function OrderMenu() {
  const router = useRouter();
  const { id, type } = useLocalSearchParams();

  const [restaurant, setRestaurant] = useState<any>(null);
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [cart, setCart] = useState<any>({});

  // --------------------------------------------------
  // LOAD RESTAURANT + APPLY HOMEBITE DYNAMIC MENUS
  // --------------------------------------------------
  useEffect(() => {
    let found: any = RESTAURANTS.find((r) => r.id === id) || null;

    // HomeBite (ID = 1) should use dynamic menu
    if (id === "1") {
      found = {
        ...found,
        todayMenu: homebiteRestaurant.todayMenu,
      };
    }

    setRestaurant(found);

    if (found) {
      const items =
        type === "lunch" ? found.todayMenu.lunch : found.todayMenu.dinner;

      // normalize items (static or dynamic)
      const normalized = items.map((item: any) => ({
        name: item.name,
        price: item.price ?? 0,
        image: item.image || null,
      }));

      setMenuItems(normalized);
    }
  }, [id, type]);

  // --------------------------------------------------
  // ADD ITEM TO CART
  // --------------------------------------------------
  const addItem = (item: any) => {
    const updated = { ...cart };

    if (!updated[item.name]) {
      updated[item.name] = { qty: 1, price: item.price, image: item.image };
    } else {
      updated[item.name].qty += 1;
    }

    setCart(updated);
  };

  // --------------------------------------------------
  // REMOVE ITEM
  // --------------------------------------------------
  const removeItem = (item: any) => {
    const updated = { ...cart };

    if (updated[item.name]) {
      updated[item.name].qty -= 1;
      if (updated[item.name].qty <= 0) delete updated[item.name];
    }

    setCart(updated);
  };

  // --------------------------------------------------
  // TOTAL
  // --------------------------------------------------
  const calculateTotal = () => {
    let total = 0;
    Object.keys(cart).forEach((key) => {
      const item = cart[key];
      total += (item.qty || 0) * (item.price || 0);
    });
    return total;
  };

  if (!restaurant)
    return (
      <View style={styles.center}>
        <Text>Loading menu...</Text>
      </View>
    );

  return (
    <View style={styles.container}>
      <BackButton />

      <Text style={styles.title}>
        {restaurant.name} — {type === "lunch" ? "Lunch" : "Dinner"} Menu
      </Text>

      <ScrollView style={{ marginBottom: 80 }}>
        {menuItems.map((item, index) => {
          const qty = cart[item.name]?.qty || 0;

          return (
            <View key={index} style={styles.card}>
              {/* Food Image */}
              {item.image ? (
                <Image source={item.image} style={styles.foodImage} />
              ) : (
                <View style={[styles.foodImage, styles.placeholder]} />
              )}

              {/* Food Info */}
              <View style={{ flex: 1, paddingLeft: 10 }}>
                <Text style={styles.dishName}>{item.name}</Text>
                <Text style={styles.price}>₹{item.price}</Text>
              </View>

              {/* Quantity Controls */}
              <View style={styles.qtyRow}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => removeItem(item)}
                >
                  <Text style={styles.qtyText}>-</Text>
                </TouchableOpacity>

                <Text style={styles.qtyNumber}>{qty}</Text>

                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => addItem(item)}
                >
                  <Text style={styles.qtyText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* CART BAR */}
      {Object.keys(cart).length > 0 && (
        <View style={styles.cartBar}>
          <Text style={styles.cartText}>Total: ₹{calculateTotal()}</Text>

          <TouchableOpacity
            style={styles.cartBtn}
            onPress={() =>
              router.push({
                pathname: "/student/order/summary",
                params: {
                  id,
                  type,
                  cart: JSON.stringify(cart),
                },
              })
            }
          >
            <Text style={styles.cartBtnText}>Continue</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#E9DEC4", padding: 15 },

  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#003B3B",
    marginVertical: 10,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
  },

  foodImage: {
    width: 70,
    height: 70,
    borderRadius: 10,
  },

  placeholder: {
    backgroundColor: "#ddd",
  },

  dishName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#003B3B",
  },

  price: {
    fontSize: 14,
    color: "#651422",
    marginTop: 3,
  },

  qtyRow: { flexDirection: "row", alignItems: "center" },

  qtyBtn: {
    backgroundColor: "#007A7A",
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },

  qtyText: { color: "white", fontSize: 18, fontWeight: "800" },

  qtyNumber: {
    width: 28,
    textAlign: "center",
    fontSize: 16,
    marginHorizontal: 6,
    fontWeight: "700",
  },

  cartBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#003B3B",
    padding: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cartText: { color: "white", fontSize: 18, fontWeight: "700" },

  cartBtn: {
    backgroundColor: "#FF8C00",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },

  cartBtnText: { color: "white", fontSize: 16, fontWeight: "800" },
});
