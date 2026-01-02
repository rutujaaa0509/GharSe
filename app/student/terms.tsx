// gharse-app/app/student/terms.tsx

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function Terms() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 50 }}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.replace("/student/dashboard")}>
          <Ionicons name="arrow-back" size={26} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Terms & Conditions</Text>
      </View>

      <Text style={styles.heading}>1. Introduction</Text>
      <Text style={styles.text}>
        Welcome to the GharSe App. By using our app and services, you agree to the
        following Terms & Conditions. Please read them carefully before using our
        platform.
      </Text>

      <Text style={styles.heading}>2. Service Usage</Text>
      <Text style={styles.text}>
        GharSe provides meal subscription services delivered by partnered kitchens.
        You agree to use the app only for lawful purposes and follow all local
        regulations.
      </Text>

      <Text style={styles.heading}>3. Subscription Policy</Text>
      <Text style={styles.text}>
        Payment must be completed before service starts. Refunds are not guaranteed
        unless the kitchen fails to provide meals consistently.
      </Text>

      <Text style={styles.heading}>4. Delivery Policy</Text>
      <Text style={styles.text}>
        Delivery time may vary depending on traffic, weather, and operational
        conditions of restaurants. GharSe is not responsible for delays caused by
        unforeseen issues.
      </Text>

      <Text style={styles.heading}>5. User Responsibilities</Text>
      <Text style={styles.text}>
        You must provide correct details (address, contact number, etc.). Misleading
        information may result in order cancellation.
      </Text>

      <Text style={styles.heading}>6. Privacy</Text>
      <Text style={styles.text}>
        We store only essential user information required to provide services. We do
        not share your data with third parties without your consent.
      </Text>

      <Text style={styles.heading}>7. Contact & Support</Text>
      <Text style={styles.text}>
        For any concerns, reach us through Customer Care or email us at:
        support@gharse.com
      </Text>

      <Text style={styles.heading}>8. Changes to Terms</Text>
      <Text style={styles.text}>
        GharSe may update these terms anytime. Continued usage of the app means you
        accept the updated terms.
      </Text>

      <Text style={styles.heading}>9. Agreement</Text>
      <Text style={styles.text}>
        By using the GharSe App, you agree to all the Terms & Conditions mentioned
        above.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 20 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
    gap: 15,
  },

  title: { fontSize: 24, fontWeight: "700" },

  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 20,
    marginBottom: 6,
  },

  text: {
    fontSize: 14,
    color: "#555",
    lineHeight: 20,
  },
});
