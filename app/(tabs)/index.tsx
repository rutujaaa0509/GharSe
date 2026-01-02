import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to GharSe 🍴</Text>
      <Text style={styles.subtitle}>Please choose your role</Text>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#FF7043" }]}
        onPress={() => router.push("/student-login")}
      >
        <Text style={styles.buttonText}>Login as Student 👨‍🎓</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#FFA726" }]}
        onPress={() => router.push("/chef-login")}
      >
        <Text style={styles.buttonText}>Login as Chef 👩‍🍳</Text>
      </TouchableOpacity>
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
    marginBottom: 10,
    color: "#E65100",
  },
  subtitle: {
    fontSize: 18,
    color: "#6D4C41",
    marginBottom: 40,
  },
  button: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    width: "80%",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
