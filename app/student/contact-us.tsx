// gharse-app/app/student/contact-us.tsx

import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Linking,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function ContactUs() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const submitForm = () => {
    if (!name || !message) {
      Alert.alert("Error", "Please fill all fields.");
      return;
    }
    Alert.alert("Success", "Your message has been sent!");
    setName("");
    setMessage("");
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.replace("/student/dashboard")}>
          <Ionicons name="arrow-back" size={26} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Contact Us</Text>
      </View>

      <Text style={styles.sectionTitle}>We’re here to help!</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Your Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Message</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Write your message..."
          multiline
          numberOfLines={5}
          value={message}
          onChangeText={setMessage}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={submitForm}>
        <Text style={styles.buttonText}>Send Message</Text>
      </TouchableOpacity>

      <View style={styles.contactBox}>
        <Text style={styles.sectionTitle}>Or Reach Us At</Text>

        <TouchableOpacity
          style={styles.option}
          onPress={() => Linking.openURL("mailto:support@gharse.com")}
        >
          <Ionicons name="mail-outline" size={22} color="#000" />
          <Text style={styles.optionText}>support@gharse.com</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.option}
          onPress={() => Linking.openURL("tel:+918530265104")}
        >
          <Ionicons name="call-outline" size={22} color="#000" />
          <Text style={styles.optionText}>+91 85302 65104</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.option}
          onPress={() => Linking.openURL("https://wa.me/918530265104")}
        >
          <Ionicons name="logo-whatsapp" size={22} color="#25D366" />
          <Text style={styles.optionText}>WhatsApp Support</Text>
        </TouchableOpacity>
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
  sectionTitle: { fontSize: 18, fontWeight: "600", marginVertical: 15 },
  inputGroup: { marginBottom: 15 },
  label: { fontSize: 14, fontWeight: "500", marginBottom: 5 },
  input: {
    backgroundColor: "#f1f1f1",
    padding: 12,
    borderRadius: 10,
    fontSize: 15,
  },
  textArea: { height: 120, textAlignVertical: "top" },
  button: {
    backgroundColor: "#000",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontSize: 16, textAlign: "center", fontWeight: "600" },
  contactBox: {
    marginTop: 30,
    padding: 20,
    backgroundColor: "#fafafa",
    borderRadius: 12,
  },
  option: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 15 },
  optionText: { fontSize: 15 },
});
