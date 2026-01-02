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
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import BackButton from "../components/BackButton";
import { loginUser, saveAuthToken } from "./api/auth";

export default function ChefLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert("Validation", "Please enter username and password.");
      return;
    }

    setLoading(true);
    try {
      const { token, user } = await loginUser(username.trim(), password);
      if (!token) throw new Error("No token returned.");

      await saveAuthToken(token);
      router.replace("/chef/dashboard");
    } catch (err: any) {
      const apiMsg =
        err?.response?.data?.detail ||
        err?.response?.data?.non_field_errors?.[0] ||
        err?.message ||
        "Invalid credentials or network issue.";
      Alert.alert("Login failed", String(apiMsg));
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.select({ ios: "padding", android: undefined })}
      style={styles.wrapper}
    >
      <View style={styles.container}>

        <BackButton />

        {/* Title */}
        <Text style={styles.heading}>Chef Login</Text>
        <Text style={styles.subheading}>
          Manage your dishes, orders & weekly planner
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
        </View>

        {/* Button */}
        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Login</Text>
          )}
        </TouchableOpacity>

        {/* Register */}
        <TouchableOpacity onPress={() => router.push("/register?role=chef")}>
          <Text style={styles.link}>New chef? Create an account</Text>
        </TouchableOpacity>

      </View>
    </KeyboardAvoidingView>
  );
}

// ---------------- STYLES ----------------
const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#E9DEC4", // same theme as student login
  },

  container: {
    flex: 1,
    padding: 26,
    justifyContent: "center",
  },

  heading: {
    fontSize: 32,
    fontWeight: "800",
    color: "#651422",             // chef wine color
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
    marginBottom: 20,
  },

  input: {
    backgroundColor: "white",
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
    backgroundColor: "#651422", // chef brand color
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
    elevation: 2,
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
    textAlign: "center",
    fontSize: 14,
    fontWeight: "600",
    color: "#007A7A",
  },
});
