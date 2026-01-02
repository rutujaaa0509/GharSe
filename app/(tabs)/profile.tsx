// 📂 gharse-app/app/(tabs)/profile.tsx
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { getUserProfile, logoutUser } from "../api/auth";

export default function ProfileScreen() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch user profile when screen loads
  useEffect(() => {
    async function fetchProfile() {
      try {
        const data = await getUserProfile();
        setUser(data);
      } catch (error) {
        alert("Session expired! Please login again.");
        router.replace("/screens/LoginScreen");
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, []);

  // 🔹 Handle logout
  const handleLogout = async () => {
    await logoutUser();
    alert("Logged out successfully 👋");
    router.replace("/screens/LoginScreen");
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#ff6f00" />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👤 Profile</Text>
      {user ? (
        <>
          <Text style={styles.info}>📧 Email: {user.email}</Text>
          <Text style={styles.info}>🆔 ID: {user.id}</Text>

          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutText}>🚪 Logout</Text>
          </TouchableOpacity>
        </>
      ) : (
        <Text style={styles.info}>User not found.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF3E0",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ff6f00",
    marginBottom: 30,
  },
  info: {
    fontSize: 16,
    marginVertical: 5,
    color: "#333",
  },
  logoutButton: {
    marginTop: 30,
    backgroundColor: "#ff6f00",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    color: "#ff6f00",
  },
});
