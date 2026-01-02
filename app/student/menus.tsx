import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";

const menus = [
  { meal: "Breakfast", items: "Poha, Chai, Banana" },
  { meal: "Lunch", items: "Roti, Dal, Rice, Sabji" },
  { meal: "Dinner", items: "Paneer Masala, Jeera Rice, Salad" },
];

export default function Menus() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Today's Menu 🍱</Text>
      <FlatList
        data={menus}
        keyExtractor={(item) => item.meal}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.meal}>{item.meal}</Text>
            <Text style={styles.items}>{item.items}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#FFFDE7" },
  title: { fontSize: 24, fontWeight: "bold", textAlign: "center", color: "#E65100", marginBottom: 15 },
  card: { backgroundColor: "#FFE0B2", padding: 15, borderRadius: 10, marginVertical: 6 },
  meal: { fontSize: 18, color: "#BF360C", fontWeight: "600" },
  items: { color: "#5D4037" },
});
