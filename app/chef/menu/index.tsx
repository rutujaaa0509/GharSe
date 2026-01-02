import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import BackButton from "../../../components/BackButton";

export default function MenuIndex() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <BackButton />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Menu Management</Text>
        <Text style={styles.subtitle}>
          Control dishes, pricing, and weekly planning for HomeBite
        </Text>
      </View>

      {/* VIEW & EDIT DISHES */}
      <TouchableOpacity
        style={[styles.card, styles.primaryCard]}
        onPress={() => router.push("/chef/menu/dishes")}
        activeOpacity={0.85}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.cardIcon}>🍽️</Text>
          <Text style={styles.cardTitle}>View & Edit Dishes</Text>
        </View>
        <Text style={styles.cardDesc}>
          Browse all dishes, update prices, categories, and availability
        </Text>
      </TouchableOpacity>

      {/* ADD DISH */}
      <TouchableOpacity
        style={[styles.card, styles.secondaryCard]}
        onPress={() => router.push("/chef/menu/add")}
        activeOpacity={0.85}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.cardIcon}>➕</Text>
          <Text style={styles.cardTitle}>Add New Dish</Text>
        </View>
        <Text style={styles.cardDesc}>
          Create a brand-new item and add it to your menu
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F4EF",
    padding: 20,
  },

  header: {
    marginBottom: 24,
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#003B3B",
  },

  subtitle: {
    fontSize: 14,
    color: "#003B3B",
    opacity: 0.65,
    marginTop: 6,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  primaryCard: {
    borderLeftWidth: 6,
    borderLeftColor: "#003B3B",
  },

  secondaryCard: {
    borderLeftWidth: 6,
    borderLeftColor: "#4CAF50",
  },

  accentCard: {
    borderLeftWidth: 6,
    borderLeftColor: "#FF9800",
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },

  cardIcon: {
    fontSize: 22,
    marginRight: 10,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#003B3B",
  },

  cardDesc: {
    fontSize: 13,
    color: "#333",
    opacity: 0.7,
    lineHeight: 18,
    marginLeft: 32,
  },
});
