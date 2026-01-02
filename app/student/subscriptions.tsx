// 📍 FILE PATH: app/student/subscriptions.tsx

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import BackButton from "../../components/BackButton";
import { RESTAURANTS } from "../data/restaurants";

/* ---------------- DAYS ---------------- */

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

/* ---------------- PLAN PRICE MATRIX ---------------- */
/* Small variation per restaurant, fully controlled */

const PLAN_PRICES: any = {
  "1": {
    weekly: [350, 450, 700],
    monthly: [1500, 2400, 3000],
  },
  "2": {
    weekly: [330, 430, 680],
    monthly: [1450, 2300, 2900],
  },
  "3": {
    weekly: [370, 480, 720],
    monthly: [1550, 2500, 3100],
  },
  "4": {
    weekly: [340, 440, 690],
    monthly: [1480, 2350, 2950],
  },
  "5": {
    weekly: [360, 470, 710],
    monthly: [1520, 2450, 3050],
  },
};

export default function Subscriptions() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const [restaurant, setRestaurant] = useState<any>(null);
  const [activeTab, setActiveTab] =
    useState<"weekly" | "monthly">("weekly");
  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  /* ---------------- LOAD RESTAURANT ---------------- */

  useEffect(() => {
    const rid = Array.isArray(id) ? id[0] : id;
    const found =
      RESTAURANTS.find((r) => String(r.id) === String(rid)) || null;
    setRestaurant(found);
  }, [id]);

  if (!restaurant) {
    return (
      <View style={styles.center}>
        <Text style={styles.loading}>Loading subscription plans…</Text>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.replace("/student/dashboard")}
        >
          <Text style={styles.backText}>Go to Dashboard</Text>
        </TouchableOpacity>
      </View>
    );
  }

  /* ---------------- PLANS ---------------- */

  const prices =
    PLAN_PRICES[restaurant.id] ||
    PLAN_PRICES["1"];

  const weeklyPlans = [
    {
      id: "w1",
      title: "Sabji Roti Plan",
      price: prices.weekly[0],
      desc: "Sabji + Roti (Lunch & Dinner)",
    },
    {
      id: "w2",
      title: "Full Thali Plan",
      price: prices.weekly[1],
      desc: "Roti, Sabji, Dal, Rice",
    },
    {
      id: "w3",
      title: "Special Thali Plan",
      price: prices.weekly[2],
      desc: "Premium meals + specials",
    },
  ];

  const monthlyPlans = [
    {
      id: "m1",
      title: "Basic Monthly Plan",
      price: prices.monthly[0],
      desc: "Simple daily meals",
    },
    {
      id: "m2",
      title: "Standard Monthly Plan",
      price: prices.monthly[1],
      desc: "Balanced & nutritious meals",
    },
    {
      id: "m3",
      title: "Premium Monthly Plan",
      price: prices.monthly[2],
      desc: "Best quality + special items",
    },
  ];

  const plans =
    activeTab === "weekly" ? weeklyPlans : monthlyPlans;

  /* ---------------- SUBSCRIBE ---------------- */

  const handleSubscribe = async () => {
    if (!selectedPlan) return;

    const data = {
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      planName: selectedPlan.title,
      price: selectedPlan.price,
      planType: activeTab,
      startDate: new Date().toISOString(),
      status: "active",
    };

    await AsyncStorage.setItem(
      "ACTIVE_SUBSCRIPTION",
      JSON.stringify(data)
    );

    router.push("/student/payment/upi");
  };

  return (
    <ScrollView style={styles.container}>
      <BackButton />

      <Text style={styles.title}>
        Subscribe to {restaurant.name}
      </Text>
      <Text style={styles.subtitle}>
        Choose a plan that fits your budget
      </Text>

      {/* ---------------- TABS ---------------- */}
      <View style={styles.tabs}>
        {["weekly", "monthly"].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tab,
              activeTab === tab && styles.activeTab,
            ]}
            onPress={() => {
              setActiveTab(tab as any);
              setSelectedPlan(null);
            }}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ---------------- PLANS ---------------- */}
      {plans.map((p) => (
        <TouchableOpacity
          key={p.id}
          style={[
            styles.card,
            selectedPlan?.id === p.id && styles.selected,
          ]}
          onPress={() => setSelectedPlan(p)}
        >
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>{p.title}</Text>
            <Text style={styles.cardPrice}>₹{p.price}</Text>
          </View>

          <Text style={styles.cardDesc}>{p.desc}</Text>

          {activeTab === "weekly" && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {DAYS.map((day) => {
                const menu = restaurant.weeklyMenu?.[day];
                if (!menu) return null;

                return (
                  <View key={day} style={styles.dayCard}>
                    <Image
                      source={restaurant.weeklyMenuImages?.[day]}
                      style={styles.dayImage}
                    />
                    <Text style={styles.dayName}>{day}</Text>
                    <Text style={styles.meal}>
                      Lunch: {menu.lunch.join(", ")}
                    </Text>
                    <Text style={styles.meal}>
                      Dinner: {menu.dinner.join(", ")}
                    </Text>
                  </View>
                );
              })}
            </ScrollView>
          )}
        </TouchableOpacity>
      ))}

      {/* ---------------- PAY ---------------- */}
      <TouchableOpacity
        style={[
          styles.payBtn,
          !selectedPlan && { backgroundColor: "#ccc" },
        ]}
        disabled={!selectedPlan}
        onPress={handleSubscribe}
      >
        <Text style={styles.payText}>
          {selectedPlan ? "Proceed to Pay" : "Select a Plan"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F6F4EF", padding: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  loading: { fontWeight: "700" },

  backBtn: {
    marginTop: 20,
    backgroundColor: "#007A7A",
    padding: 12,
    borderRadius: 10,
  },
  backText: { color: "white", fontWeight: "800" },

  title: { fontSize: 26, fontWeight: "800", marginTop: 10 },
  subtitle: { opacity: 0.7, marginBottom: 20 },

  tabs: {
    flexDirection: "row",
    backgroundColor: "#E1E1E1",
    borderRadius: 12,
    marginBottom: 20,
  },
  tab: { flex: 1, padding: 12, alignItems: "center" },
  activeTab: { backgroundColor: "#007A7A", borderRadius: 12 },
  tabText: { fontWeight: "700" },
  activeTabText: { color: "white" },

  card: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  selected: { borderColor: "#007A7A", borderWidth: 2 },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardTitle: { fontSize: 18, fontWeight: "800" },
  cardPrice: { fontSize: 18, fontWeight: "800", color: "#651422" },
  cardDesc: { marginTop: 6, opacity: 0.8 },

  dayCard: {
    width: 220,
    marginRight: 12,
    marginTop: 12,
    backgroundColor: "#fafafa",
    borderRadius: 14,
    padding: 10,
  },
  dayImage: { width: "100%", height: 110, borderRadius: 12 },
  dayName: { fontWeight: "800", marginTop: 6 },
  meal: { fontSize: 12, opacity: 0.7 },

  payBtn: {
    backgroundColor: "#651422",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 40,
  },
  payText: { color: "white", fontSize: 18, fontWeight: "800" },
});
