import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import BackButton from "../components/BackButton";

const BASE_URL = "http://127.0.0.1:8000";

export default function RegisterScreen() {
  const router = useRouter();
  const { role } = useLocalSearchParams(); // 👈 get role (student / chef)

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [loading, setLoading] = useState(false);

  const finalRole = role || "student"; // default → student

  const handleRegister = async () => {
    if (!username.trim() || !password.trim() || !password2.trim()) {
      Alert.alert("Validation", "Please fill all fields.");
      return;
    }
    if (password !== password2) {
      Alert.alert("Validation", "Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/auth/users/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.status === 201) {
        Alert.alert("Success", "Account created successfully!");
        router.replace(finalRole === "chef" ? "/chef-login" : "/student-login");
      } else if (data.username) {
        Alert.alert("Error", data.username.join(", "));
      } else if (data.password) {
        Alert.alert("Error", data.password.join(", "));
      } else {
        Alert.alert("Error", JSON.stringify(data));
      }
    } catch (err) {
      Alert.alert("Network Error", "Could not connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.select({ ios: "padding", android: undefined })}
      style={styles.wrapper}
    >
      <ScrollView contentContainerStyle={styles.container}>

        <BackButton />

        {/* Dynamic Title */}
        <Text style={styles.heading}>
          {finalRole === "chef" ? "Create Chef Account" : "Create Student Account"}
        </Text>

        <Text style={styles.subheading}>
          {finalRole === "chef"
            ? "Join GharSe as a Chef and start serving!"
            : "Join GharSe and enjoy home-cooked food."}
        </Text>

        {/* Inputs */}
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor="#6A7B7C"
            autoCapitalize="none"
            value={username}
            onChangeText={setUsername}
          />

          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#6A7B7C"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TextInput
            style={styles.input}
            placeholder="Confirm Password"
            placeholderTextColor="#6A7B7C"
            secureTextEntry
            value={password2}
            onChangeText={setPassword2}
          />
        </View>

        {/* Register Button */}
        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleRegister}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "Creating..." : "Register"}
          </Text>
        </TouchableOpacity>

        {/* Dynamic Login link */}
        <TouchableOpacity
          onPress={() =>
            router.push(finalRole === "chef" ? "/chef-login" : "/student-login")
          }
        >
          <Text style={styles.link}>
            Already have an account? Login
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ---------------- STYLE ----------------

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#E9DEC4",
  },

  container: {
    flexGrow: 1,
    padding: 26,
    justifyContent: "center",
    alignItems: "center",
  },

  heading: {
    fontSize: 32,
    fontWeight: "800",
    color: "#003B3B",
    textAlign: "center",
    letterSpacing: 1,
    marginBottom: 6,
  },

  subheading: {
    textAlign: "center",
    color: "#003B3B",
    opacity: 0.7,
    marginBottom: 30,
    fontSize: 14,
  },

  inputWrapper: {
    width: "100%",
    marginBottom: 20,
  },

  input: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#AEBFC1",
    marginBottom: 12,
    fontSize: 15,
    color: "#003B3B",
  },

  button: {
    width: "100%",
    backgroundColor: "#007A7A",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },

  buttonDisabled: { opacity: 0.7 },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  link: {
    marginTop: 18,
    color: "#651422",
    fontSize: 14,
    fontWeight: "600",
  },
});
