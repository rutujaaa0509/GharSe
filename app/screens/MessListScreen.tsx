import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { colors } from "../theme";

const messProviders = [
  { id: "1", name: "Mummy's Kitchen", meals: "3 meals/day", price: "₹2500/month" },
  { id: "2", name: "Annapurna Mess", meals: "2 meals/day", price: "₹2200/month" },
  { id: "3", name: "TiffinWala", meals: "Lunch & Dinner", price: "₹2700/month" },
];

export default function MessListScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Your Mess 🍴</Text>

      <FlatList
        data={messProviders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.details}>{item.meals}</Text>
            <Text style={styles.price}>{item.price}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.secondary, padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", color: colors.primary, marginBottom: 20 },
  card: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  name: { fontSize: 20, fontWeight: "bold", color: colors.text },
  details: { fontSize: 14, color: "#666", marginVertical: 4 },
  price: { fontSize: 16, fontWeight: "600", color: colors.primary },
});
