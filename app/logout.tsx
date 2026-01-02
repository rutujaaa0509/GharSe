import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import BackButton from "../components/BackButton";

export default function LogoutScreen() {
  const router = useRouter();

  const confirmLogout = () => {
    Alert.alert(
      "Confirm Logout",
      "Are you sure you want to log out?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: handleLogout,
        },
      ]
    );
  };

  const handleLogout = async () => {
    try {
      // ✅ Clear only user-related data (safe for demo)
      await AsyncStorage.removeItem("ACTIVE_SUBSCRIPTION");
      await AsyncStorage.removeItem("orders");

      // If you store auth/user flag, clear it here
      // await AsyncStorage.removeItem("USER_LOGGED_IN");

      router.replace("/"); // or "/login" if you have login screen
    } catch (e) {
      console.log("Logout error", e);
    }
  };

  return (
    <View style={styles.container}>
      <BackButton />

      <Text style={styles.title}>Logout</Text>

      <Text style={styles.desc}>
        You will be logged out from your account.
      </Text>

      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={confirmLogout}
      >
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4EFE6",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    marginTop: 20,
    marginBottom: 10,
    color: "#003B3B",
  },
  desc: {
    fontSize: 14,
    color: "#555",
    marginBottom: 30,
  },
  logoutBtn: {
    backgroundColor: "#C62828",
    paddingVertical: 16,
    borderRadius: 16,
  },
  logoutText: {
    color: "white",
    fontSize: 16,
    fontWeight: "800",
    textAlign: "center",
  },
});
