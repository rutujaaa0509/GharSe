// app/components/Card.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme";

export default function Card({ title, subtitle, price }: { title: string; subtitle: string; price?: string }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
      {price && <Text style={styles.price}>{price}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 18,
    marginVertical: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  title: { fontSize: 18, fontWeight: "bold", color: colors.text },
  subtitle: { fontSize: 14, color: "#555", marginTop: 4 },
  price: { fontSize: 16, fontWeight: "600", color: colors.primary, marginTop: 8 },
});
