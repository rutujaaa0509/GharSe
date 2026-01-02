// app/chef-dashboard.tsx
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ChefDashboard() {
  const router = useRouter();

  const handleLogout = async () => {
    await AsyncStorage.clear();
    router.replace("/chef/login"); // Go back to login
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Chef 👩‍🍳</Text>
      <Text style={styles.subtitle}>Manage your meals and orders here!</Text>

      <TouchableOpacity style={styles.card}>
        <Text style={styles.cardText}>📦 Orders</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Text style={styles.cardText}>🍲 Your Menu</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Text style={styles.cardText}>👤 Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF3E0",
    padding: 20,
  },
  title: {
    fontSize: 24,
    color: "#E65100",
    fontWeight: "bold",
    marginTop: 40,
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    color: "#6D4C41",
    marginVertical: 10,
    fontSize: 16,
  },
  card: {
    backgroundColor: "#FFB74D",
    padding: 20,
    borderRadius: 12,
    marginVertical: 10,
  },
  cardText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "600",
    textAlign: "center",
  },
  logoutButton: {
    backgroundColor: "#E53935",
    padding: 15,
    borderRadius: 10,
    marginTop: 30,
  },
  logoutText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
  },
});
