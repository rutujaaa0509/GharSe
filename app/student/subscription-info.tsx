// 📍 FILE PATH: app/student/subscription-info.tsx
// Shows active subscription details safely (no crashes)

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import BackButton from "../../components/BackButton";

const SUBSCRIPTION_KEY = "ACTIVE_SUBSCRIPTION";

export default function SubscriptionInfo() {
  const router = useRouter();
  const [subscription, setSubscription] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSubscription = async () => {
      try {
        const json = await AsyncStorage.getItem(SUBSCRIPTION_KEY);
        if (json) {
          setSubscription(JSON.parse(json));
        }
      } catch (e) {
        console.warn("Failed to load subscription");
      } finally {
        setLoading(false);
      }
    };

    loadSubscription();
  }, []);

  /* ---------- LOADING ---------- */
  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.loadingText}>Loading subscription…</Text>
      </View>
    );
  }

  /* ---------- EMPTY STATE ---------- */
  if (!subscription) {
    return (
      <View style={styles.emptyContainer}>
        <BackButton />
        <Text style={styles.emptyTitle}>No Active Subscription</Text>
        <Text style={styles.emptySub}>
          You haven’t subscribed to any plan yet.
        </Text>

        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => router.replace("/student/dashboard")}
        >
          <Text style={styles.primaryBtnText}>Explore Restaurants</Text>
        </TouchableOpacity>
      </View>
    );
  }

  /* ---------- SAFE DATE CALCULATION ---------- */
  const startDate = new Date(subscription.startDate);
  const endDate = new Date(startDate);

  if (subscription.planType === "weekly") {
    endDate.setDate(startDate.getDate() + 7);
  } else {
    endDate.setDate(startDate.getDate() + 30);
  }

  /* ---------- ACTIVE SUBSCRIPTION ---------- */
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <BackButton />

      <Text style={styles.header}>My Subscription</Text>

      <View style={styles.statusBadge}>
        <Text style={styles.statusText}>ACTIVE</Text>
      </View>

      <View style={styles.card}>
        <Info label="Restaurant" value={subscription.restaurantName} />
        <Info label="Plan" value={subscription.planName} />
        <Info label="Amount Paid" value={`₹${subscription.price}`} />

        <View style={styles.divider} />

        <Info
          label="Start Date"
          value={startDate.toDateString()}
        />
        <Info
          label="End Date"
          value={endDate.toDateString()}
        />
      </View>

      <TouchableOpacity
        style={styles.secondaryBtn}
        onPress={() => router.replace("/student/dashboard")}
      >
        <Text style={styles.secondaryBtnText}>Go to Dashboard</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

/* ---------- REUSABLE INFO ROW ---------- */
function Info({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F4EF",
    padding: 20,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F6F4EF",
  },

  loadingText: {
    fontSize: 16,
    fontWeight: "700",
    opacity: 0.7,
  },

  header: {
    fontSize: 28,
    fontWeight: "800",
    color: "#003B3B",
    marginVertical: 16,
  },

  statusBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#007A7A",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
  },

  statusText: {
    color: "white",
    fontWeight: "800",
    letterSpacing: 1,
    fontSize: 13,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 18,
    padding: 20,
    elevation: 4,
    marginBottom: 30,
  },

  row: {
    marginBottom: 14,
  },

  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#007A7A",
  },

  value: {
    fontSize: 18,
    fontWeight: "800",
    color: "#003B3B",
    marginTop: 2,
  },

  divider: {
    height: 1,
    backgroundColor: "#E0E0E0",
    marginVertical: 14,
  },

  emptyContainer: {
    flex: 1,
    backgroundColor: "#F6F4EF",
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },

  emptyTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#003B3B",
    marginBottom: 8,
  },

  emptySub: {
    fontSize: 15,
    opacity: 0.7,
    textAlign: "center",
    marginBottom: 24,
  },

  primaryBtn: {
    backgroundColor: "#007A7A",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 14,
  },

  primaryBtnText: {
    color: "white",
    fontSize: 16,
    fontWeight: "800",
  },

  secondaryBtn: {
    backgroundColor: "#651422",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },

  secondaryBtnText: {
    color: "white",
    fontSize: 16,
    fontWeight: "800",
  },
});
