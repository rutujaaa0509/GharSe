// 📍 app/student/restaurant/[id].tsx
// Restaurant Details Screen
// - Shows today's menu based on current day
// - Stable pricing (Lunch ≤ ₹120, Dinner ≤ ₹100)
// - Weekly menu cards with images + modal
// - Add to cart + subscription CTA
// - HomeBite chef menu sync (AsyncStorage)

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Modal,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

import BackButton from "../../../components/BackButton";
import BottomCartBar from "../../components/BottomCartBar";
import { useCartStore } from "../../store/cartStore";
import { RESTAURANTS } from "../data/restaurants";


const getRestaurantImage = (id: string) => {
  switch (id) {
    case "homebite":
      return require("../../../assets/images/newimages/homebite_pic.webp");
    case "mykitchen":
      return require("../../../assets/images/newimages/mykitchen_pic.jpg");
    case "foodmumma":
      return require("../../../assets/images/newimages/foodmumma_pic.jpg");
    case "annapurna":
      return require("../../../assets/images/newimages/annapurna_pic.png");
    case "prernamess":
      return require("../../../assets/images/newimages/prernamess_pic2.jpg");
  }
};

/* ---------------- CONSTANTS ---------------- */

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

/* ---------------- PRICE DISTRIBUTION ---------------- */
/* Ensures total never exceeds maxTotal */

const distributePrices = (items: string[], maxTotal: number) => {
  if (!items || items.length === 0) return [];

  const base = Math.floor(maxTotal / items.length / 10) * 10;
  let remaining = maxTotal - base * items.length;

  return items.map((name) => {
    let price = base;
    if (remaining >= 10) {
      price += 10;
      remaining -= 10;
    }
    return { name, price };
  });
};

export default function RestaurantDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const cart = useCartStore((s) => s.cart);
  const addToCart = useCartStore((s) => s.addToCart);
  const increaseQty = useCartStore((s) => s.increaseQty);
  const decreaseQty = useCartStore((s) => s.decreaseQty);

  const restaurant: any = RESTAURANTS.find(
    (r) => String(r.id) === String(id)
  );

  const [selectedDay, setSelectedDay] = useState<any>(null);

  /* ---------- CHEF MENU (HOMEBITE ONLY) ---------- */
  const [chefWeeklyMenu, setChefWeeklyMenu] = useState<any | null>(null);

  useEffect(() => {
    const loadChefMenu = async () => {
      if (restaurant?.id === "homebite") {
        const data = await AsyncStorage.getItem(
          "CHEF_WEEKLY_MENU_HOMEBITE"
        );
        if (data) {
          setChefWeeklyMenu(JSON.parse(data));
        }
      }
    };

    loadChefMenu();
  }, [restaurant]);

  if (!restaurant) {
    return (
      <View style={styles.center}>
        <Text>Restaurant not found</Text>
      </View>
    );
  }

  /* ---------- FINAL WEEKLY MENU SOURCE ---------- */
  const finalWeeklyMenu =
    restaurant.id === "homebite" && chefWeeklyMenu
      ? chefWeeklyMenu
      : restaurant.weeklyMenu;

  /* ---------------- TODAY MENU ---------------- */

  const today = DAYS[new Date().getDay()];

  const [todayMenu] = useState(() => ({
    lunch: distributePrices(
      finalWeeklyMenu?.[today]?.lunch || [],
      120
    ),
    dinner: distributePrices(
      finalWeeklyMenu?.[today]?.dinner || [],
      100
    ),
  }));

  /* ---------------- CART HELPERS ---------------- */

  const getQty = (dish: string, type: "Lunch" | "Dinner") =>
    cart.find(
      (i) =>
        i.id === `${restaurant.id}_${dish}_${type}` &&
        i.type === type
    )?.qty || 0;

  const addDish = (dish: any, type: "Lunch" | "Dinner") =>
    addToCart({
      id: `${restaurant.id}_${dish.name}_${type}`,
      name: dish.name,
      price: dish.price,
      type,
    });

  /* ---------------- WEEKLY LIST ---------------- */

  const WEEKLY_LIST = DAYS.map((day) => ({
    day,
    image: restaurant.weeklyMenuImages?.[day],
    lunch: finalWeeklyMenu?.[day]?.lunch || [],
    dinner: finalWeeklyMenu?.[day]?.dinner || [],
  }));

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 200 }}
      >
        <BackButton />

        <Image
          source={getRestaurantImage(restaurant.id)}
          style={styles.hero}
        />


        <View style={styles.infoBox}>
          <Text style={styles.name}>{restaurant.name}</Text>
          <Text style={styles.meta}>
            {restaurant.cuisine} • ⭐ {restaurant.rating}
          </Text>

          {restaurant.id === "homebite" && chefWeeklyMenu && (
            <Text style={styles.chefBadge}>Updated by Chef</Text>
          )}

          <Text style={styles.price}>Lunch • Dinner</Text>
        </View>

        <Text style={styles.heading}>Today’s Menu ({today})</Text>

        {(["lunch", "dinner"] as const).map((type) => (
          <View key={type}>
            <Text style={styles.subHeading}>
              {type === "lunch" ? "Lunch" : "Dinner"}
            </Text>

            {todayMenu[type].map((dish, i) => {
              const qty = getQty(
                dish.name,
                type === "lunch" ? "Lunch" : "Dinner"
              );
              const itemId = `${restaurant.id}_${dish.name}_${type}`;

              return (
                <View key={i} style={styles.menuRow}>
                  <View>
                    <Text style={styles.menuItem}>{dish.name}</Text>
                    <Text style={styles.menuPrice}>₹{dish.price}</Text>
                  </View>

                  {qty === 0 ? (
                    <TouchableOpacity
                      style={styles.addBtn}
                      onPress={() =>
                        addDish(
                          dish,
                          type === "lunch" ? "Lunch" : "Dinner"
                        )
                      }
                    >
                      <Text style={styles.addText}>ADD</Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={styles.qtyBox}>
                      <TouchableOpacity
                        onPress={() =>
                          decreaseQty(
                            itemId,
                            type === "lunch" ? "Lunch" : "Dinner"
                          )
                        }
                      >
                        <Text style={styles.qtyBtn}>−</Text>
                      </TouchableOpacity>

                      <Text style={styles.qty}>{qty}</Text>

                      <TouchableOpacity
                        onPress={() =>
                          increaseQty(
                            itemId,
                            type === "lunch" ? "Lunch" : "Dinner"
                          )
                        }
                      >
                        <Text style={styles.qtyBtn}>+</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        ))}

        <Text style={styles.heading}>Weekly Menu</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {WEEKLY_LIST.map((item) => (
            <TouchableOpacity
              key={item.day}
              style={styles.weekCard}
              onPress={() => setSelectedDay(item)}
            >
              <Image source={item.image} style={styles.weekImage} />
              <Text style={styles.weekDay}>{item.day}</Text>
              <Text style={styles.weekHint}>Tap to view</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </ScrollView>

      <TouchableOpacity
        style={styles.subscribeBtn}
        onPress={() =>
          router.push({
            pathname: "/student/subscriptions",
            params: { id: restaurant.id },
          })
        }
      >
        <Text style={styles.subscribeText}>
          View Subscription Plans
        </Text>
      </TouchableOpacity>

      <BottomCartBar />

      {/* ---------------- WEEKLY MODAL ---------------- */}
      <Modal visible={!!selectedDay} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Image
              source={selectedDay?.image}
              style={styles.modalImage}
            />

            <Text style={styles.modalTitle}>
              {selectedDay?.day} Menu
            </Text>

            <ScrollView>
              <Text style={styles.modalSub}>Lunch</Text>
              {selectedDay?.lunch.map((d: string, i: number) => (
                <Text key={i} style={styles.modalItem}>
                  • {d}
                </Text>
              ))}

              <Text style={styles.modalSub}>Dinner</Text>
              {selectedDay?.dinner.map((d: string, i: number) => (
                <Text key={i} style={styles.modalItem}>
                  • {d}
                </Text>
              ))}
            </ScrollView>

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setSelectedDay(null)}
            >
              <Text style={{ color: "white", fontWeight: "700" }}>
                Close
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: { backgroundColor: "#F6F4EF" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  hero: { width: "100%", height: 10 },

  infoBox: { padding: 20 },
  name: { fontSize: 28, fontWeight: "800", color: "#003B3B" },
  meta: { opacity: 0.7 },

  chefBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#E6F4EA",
    color: "#1B5E20",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    fontSize: 12,
    fontWeight: "700",
    marginTop: 6,
  },

  price: { marginTop: 6, fontWeight: "700", color: "#651422" },

  heading: { fontSize: 20, fontWeight: "800", margin: 20 },
  subHeading: { fontSize: 16, fontWeight: "700", marginHorizontal: 20 },

  menuRow: {
    backgroundColor: "white",
    marginHorizontal: 20,
    marginVertical: 6,
    padding: 14,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  menuItem: { fontWeight: "700" },
  menuPrice: { fontWeight: "700", marginTop: 4 },

  addBtn: {
    borderWidth: 1,
    borderColor: "#007A7A",
    borderRadius: 6,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },

  addText: { color: "#007A7A", fontWeight: "800" },

  qtyBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#007A7A",
    borderRadius: 6,
  },

  qtyBtn: { color: "white", fontSize: 18, paddingHorizontal: 10 },
  qty: { color: "white", fontWeight: "800", paddingHorizontal: 6 },

  weekCard: {
    width: 160,
    backgroundColor: "white",
    marginLeft: 16,
    padding: 10,
    borderRadius: 14,
  },

  weekImage: { width: 140, height: 250, borderRadius: 12 },
  weekDay: { fontWeight: "800", marginTop: 6 },
  weekHint: { fontSize: 12, opacity: 0.9 },

  subscribeBtn: {
    position: "absolute",
    bottom: 90,
    left: 20,
    right: 20,
    backgroundColor: "#651422",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  subscribeText: { color: "white", fontWeight: "800" },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20,
  },

  modalBox: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 16,
    maxHeight: "100%",
  },

  modalImage: {
    width: "100%",
    height: 430,
    borderRadius: 14,
    marginBottom: 20,
  },

  modalTitle: { fontSize: 20, fontWeight: "800", marginBottom: 2 },
  modalSub: { fontWeight: "800", marginTop: 5 },
  modalItem: { marginLeft: 8, marginTop: 4 },

  closeBtn: {
    marginTop: 16,
    backgroundColor: "#007A7A",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
});
