import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ChefLogin() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Missing Fields", "Please enter all details");
      return;
    }

    const stored = await AsyncStorage.getItem("USERS");
    const users = stored ? JSON.parse(stored) : [];

    const user = users.find(
      (u: any) =>
        u.username === username &&
        u.password === password &&
        u.role === "chef"
    );

    if (!user) {
      Alert.alert(
        "Login Failed",
        "Invalid credentials or not registered as Chef"
      );
      return;
    }

    // Save session
    await AsyncStorage.setItem(
      "LOGGED_IN_USER",
      JSON.stringify(user)
    );

    router.replace("/chef/dashboard");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chef Panel</Text>
      <Text style={styles.subtitle}>
        Login to manage HomeBite
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        autoCapitalize="none"
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push("/register")}
      >
        <Text style={styles.link}>
          New chef? Register here
        </Text>
      </TouchableOpacity>
    </View>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#F6F4EF",
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    textAlign: "center",
    color: "#003B3B",
    marginBottom: 6,
  },

  subtitle: {
    textAlign: "center",
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 30,
  },

  input: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#DADADA",
  },

  button: {
    backgroundColor: "#003B3B",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "800",
  },

  link: {
    textAlign: "center",
    fontSize: 13,
    marginTop: 16,
    color: "#007A7A",
    fontWeight: "600",
  },
});
