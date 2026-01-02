import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useRouter } from "expo-router";  // Ensure expo-router is installed and set up correctly
import { colors } from "../theme";  // Make sure colors are imported correctly from the theme

export default function Dashboard() {
  const router = useRouter();  // Hook to navigate between pages

  return (
    <View style={styles.container}>
      {/* Logo Image */}
      <Image
        source={{ uri: "https://img.icons8.com/color/96/food-bar.png" }}
        style={styles.logo}
      />
      
      {/* Title Text */}
      <Text style={styles.title}>Welcome to Dashboard 🎯</Text>

      {/* Go to Home Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("../(tabs)/index")}  // Adjust the path as per your routing setup
      >
        <Text style={styles.buttonText}>Go to Home</Text>
      </TouchableOpacity>

      {/* Logout Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.replace("/screens/LoginScreen")}  // Adjust path if necessary
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.secondary,  // Make sure colors.secondary is defined
    padding: 20,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: colors.primary,  // Ensure colors.primary is defined
    marginBottom: 20,
  },
  button: {
    width: "80%",
    backgroundColor: colors.primary,  // Ensure colors.primary is defined
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
  },
  buttonText: {
    color: colors.white,  // Ensure colors.white is defined
    fontSize: 18,
    fontWeight: "bold",
  },
});
