// 📍 app/chef/dashboard.tsx
// Chef Dashboard (FINAL & VERIFIED)
// - Entry screen after chef login
// - Local chef image (no internet dependency)
// - Correct routing
// - Professional + homely UI
// - Demo safe

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import BackButton from "../../components/BackButton";

export default function ChefDashboard() {
  const router = useRouter();

  // Demo stats
  const stats = {
    dishes: 24,
    orders: 112,
    rating: 4.7,
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <BackButton />

      {/* HEADER */}
      <View style={styles.header}>
        <Image
          source={require("../../assets/images/newimages/chef.png")} // ✅ LOCAL IMAGE
          style={styles.avatar}
        />

        <View>
          <Text style={styles.title}>Welcome, Chef</Text>
          <Text style={styles.subtitle}>
            HomeBite kitchen control panel
          </Text>
        </View>
      </View>

      {/* STATS */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNum}>{stats.dishes}</Text>
          <Text style={styles.statLabel}>Dishes</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNum}>{stats.orders}</Text>
          <Text style={styles.statLabel}>Orders</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNum}>{stats.rating}</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
      </View>

      {/* PRIMARY ACTION */}
      <Text style={styles.sectionTitle}>Management</Text>

      <TouchableOpacity
        style={styles.primaryBtn}
        onPress={() => router.push("/chef/menu/editWeekly")} // ✅ FIXED PATH
      >
        <Text style={styles.primaryBtnText}>Weekly Planner</Text>
        <Text style={styles.btnHint}>
          Update HomeBite weekly menu
        </Text>
      </TouchableOpacity>

      {/* SECONDARY ACTIONS */}
      <Text style={styles.sectionTitle}>Other</Text>


      <TouchableOpacity
        style={styles.secondaryBtn}
        onPress={() => router.push("/chef/menu")}
      >
        <Text style={styles.secondaryBtnText}>Menu</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryBtn}
        onPress={() => router.push("/chef/profile")}
      >
        <Text style={styles.secondaryBtnText}>Profile</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F4EF",
    padding: 20,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    marginRight: 14,
  },

  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#003B3B",
  },

  subtitle: {
    fontSize: 14,
    opacity: 0.65,
    marginTop: 2,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  statCard: {
    flex: 1,
    backgroundColor: "white",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },

  statNum: {
    fontSize: 22,
    fontWeight: "800",
    color: "#003B3B",
  },

  statLabel: {
    fontSize: 13,
    opacity: 0.6,
    marginTop: 4,
  },

  sectionTitle: {
    marginTop: 30,
    fontSize: 18,
    fontWeight: "800",
    color: "#003B3B",
    marginBottom: 10,
  },

  primaryBtn: {
    backgroundColor: "#003B3B",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
  },

  primaryBtnText: {
    color: "white",
    fontSize: 17,
    fontWeight: "800",
  },

  btnHint: {
    color: "white",
    opacity: 0.8,
    fontSize: 12,
    marginTop: 4,
  },

  secondaryBtn: {
    backgroundColor: "white",
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#DADADA",
  },

  secondaryBtnText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#003B3B",
  },
});
