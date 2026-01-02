import React from "react";
import { View, Text, StyleSheet } from "react-native";
import BackButton from "../components/BackButton";

export default function Dashboard() {
  return (
    <View style={styles.container}>
      <BackButton />
      <Text style={styles.title}>🎉 Welcome to GharSe Dashboard</Text>
      <Text style={styles.subtitle}>Explore your options below!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#FFF8E1" },
  title: { fontSize: 24, fontWeight: "bold", color: "#F57C00" },
  subtitle: { marginTop: 10, color: "#555" },
});
