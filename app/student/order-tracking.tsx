import { View, Text, StyleSheet } from "react-native";
import BackButton from "../../components/BackButton";

const steps = [
  "Order Received",
  "Preparing Food",
  "Out for Delivery",
  "Delivered",
];

export default function OrderTracking() {
  return (
    <View style={styles.container}>
      <BackButton />
      <Text style={styles.title}>Track Order</Text>

      {steps.map((step, index) => (
        <View key={index} style={styles.stepRow}>
          <View style={styles.circle} />
          <View style={styles.line} />
          <Text style={styles.text}>{step}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4EFE6", padding: 20 },
  title: { fontSize: 22, fontWeight: "800", marginBottom: 30 },
  stepRow: { flexDirection: "row", alignItems: "center", marginBottom: 26 },
  circle: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#007A7A",
  },
  line: {
    width: 30,
    height: 2,
    backgroundColor: "#007A7A",
    marginHorizontal: 8,
  },
  text: { fontWeight: "600" },
});
