// gharse-app/app/student/customer-care.tsx

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function CustomerCare() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.replace("/student/dashboard")}>
          <Ionicons name="arrow-back" size={26} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Customer Care</Text>
      </View>

      <Text style={styles.sectionTitle}>Need Help?</Text>
      <Text style={styles.description}>
        Our support team is available 7 days a week to assist you.
      </Text>

      {/* Support Options */}
      <View style={styles.supportBox}>

        {/* Call */}
        <TouchableOpacity
          style={styles.supportRow}
          onPress={() => Linking.openURL("tel:+918530265104")}
        >
          <Ionicons name="call-outline" size={24} color="#000" />
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.optionTitle}>Call Us</Text>
            <Text style={styles.optionDesc}>+91 85302 65104</Text>
          </View>
        </TouchableOpacity>

        {/* WhatsApp */}
        <TouchableOpacity
          style={styles.supportRow}
          onPress={() => Linking.openURL("https://wa.me/918530265104")}
        >
          <Ionicons name="logo-whatsapp" size={24} color="#25D366" />
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.optionTitle}>WhatsApp Support</Text>
            <Text style={styles.optionDesc}>Chat with us instantly</Text>
          </View>
        </TouchableOpacity>

        {/* Email */}
        <TouchableOpacity
          style={styles.supportRow}
          onPress={() => Linking.openURL("mailto:support@gharse.com")}
        >
          <Ionicons name="mail-outline" size={24} color="#000" />
          <View style={{ marginLeft: 12 }}>
            <Text style={styles.optionTitle}>Email</Text>
            <Text style={styles.optionDesc}>support@gharse.com</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* FAQ Section */}
      <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>

      <View style={styles.faqBox}>
        <Text style={styles.faqQ}>• How do I cancel my subscription?</Text>
        <Text style={styles.faqA}>
          Go to “Your Subscription” page → Manage Plan.
        </Text>

        <Text style={[styles.faqQ, { marginTop: 12 }]}>
          • What if my food is not delivered?
        </Text>
        <Text style={styles.faqA}>
          Contact your restaurant from the App or reach Customer Care.
        </Text>

        <Text style={[styles.faqQ, { marginTop: 12 }]}>
          • How to change delivery time?
        </Text>
        <Text style={styles.faqA}>
          You can customize timings inside your Subscription settings.
        </Text>
      </View>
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

  sectionTitle: { fontSize: 20, fontWeight: "700", marginTop: 25 },

  description: { fontSize: 14, color: "#555", marginTop: 8 },

  supportBox: {
    marginTop: 20,
    padding: 20,
    backgroundColor: "#fafafa",
    borderRadius: 12,
  },

  supportRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  optionTitle: { fontSize: 16, fontWeight: "600" },

  optionDesc: { fontSize: 13, color: "#555" },

  faqBox: {
    marginTop: 15,
    backgroundColor: "#f9f9f9",
    padding: 18,
    borderRadius: 12,
  },

  faqQ: { fontSize: 15, fontWeight: "600", color: "#333" },

  faqA: { fontSize: 14, color: "#555", marginTop: 3 },
});
