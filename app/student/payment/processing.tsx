// 📁 app/student/payment/processing.tsx

import React, { useEffect } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";

export default function PaymentProcessing() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/student/payment/success");
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#007A7A" />
      <Text style={styles.text}>Processing payment...</Text>
      <Text style={styles.sub}>
        Please wait, do not press back
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4EFE6",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: "700",
    color: "#003B3B",
  },
  sub: {
    marginTop: 6,
    fontSize: 13,
    opacity: 0.6,
  },
});
