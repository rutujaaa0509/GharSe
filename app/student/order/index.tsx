import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import BackButton from "../../../components/BackButton";

export default function OrderSelection() {
  const { id } = useLocalSearchParams(); // restaurant ID
  const router = useRouter();

  return (
    <View style={styles.container}>
      <BackButton />

      <Text style={styles.title}>Choose Your Meal</Text>
      <Text style={styles.subtitle}>
        Select whether you want Lunch or Dinner today
      </Text>

      {/* LUNCH CARD */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push(`/student/order/menu?id=${id}&type=lunch`)}
      >
        <Text style={styles.cardTitle}>Lunch</Text>
        <Text style={styles.cardDesc}>Fresh home-style lunch options</Text>
      </TouchableOpacity>

      {/* DINNER CARD */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push(`/student/order/menu?id=${id}&type=dinner`)}
      >
        <Text style={styles.cardTitle}>Dinner</Text>
        <Text style={styles.cardDesc}>Light and tasty dinner meals</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E9DEC4",
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#003B3B",
    marginTop: 10,
  },

  subtitle: {
    fontSize: 15,
    color: "#003B3B",
    opacity: 0.7,
    marginBottom: 30,
  },

  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    elevation: 3,
    borderLeftWidth: 6,
    borderLeftColor: "#007A7A",
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#003B3B",
  },

  cardDesc: {
    fontSize: 14,
    color: "#003B3B",
    opacity: 0.7,
    marginTop: 6,
  },
});
