// app/screens/ProfileScreen.tsx
import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Profile 👤</Text>

      <Button
        title="Go to Home"
        onPress={() => router.push("/screens/HomeScreen")}
      />

      <Button
        title="Logout"
        onPress={() => router.replace("/screens/LoginScreen")}
        color="red"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 30,
  },
});
