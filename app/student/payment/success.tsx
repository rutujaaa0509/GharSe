// 📍 app/student/payment/success.tsx
// Fake payment success

import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function PaymentSuccess() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.tick}>✔</Text>
      <Text style={styles.title}>Payment Successful</Text>
      <Text style={styles.sub}>
        Your order has been placed successfully
      </Text>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => router.replace("/student/dashboard")}
      >
        <Text style={styles.btnText}>Go to Dashboard</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F4EF",
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },

  tick: {
    fontSize: 64,
    color: "#007A7A",
    marginBottom: 10,
  },

  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#003B3B",
  },

  sub: {
    opacity: 0.7,
    marginVertical: 10,
    textAlign: "center",
  },

  btn: {
    backgroundColor: "#007A7A",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 14,
    marginTop: 20,
  },

  btnText: {
    color: "white",
    fontSize: 16,
    fontWeight: "800",
  },
});
