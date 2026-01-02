import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const FEEDBACK_EMAIL = "yourmail@gmail.com"; // 🔴 put your email

export default function Feedback() {
  const router = useRouter();

  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("App");

  const [showSuccess, setShowSuccess] = useState(false);

  const submitFeedback = async () => {
    if (rating === 0 || feedback.trim() === "") {
      alert("Please rate us and write feedback 💬");
      return;
    }

    // 📦 Save feedback locally (demo proof)
    const newFeedback = {
      id: Date.now().toString(),
      rating,
      feedback,
      email,
      category,
      createdAt: new Date().toISOString(),
    };

    const old = await AsyncStorage.getItem("FEEDBACKS");
    const feedbacks = old ? JSON.parse(old) : [];

    await AsyncStorage.setItem(
      "FEEDBACKS",
      JSON.stringify([newFeedback, ...feedbacks])
    );

    // 🎉 Show custom success modal
    setShowSuccess(true);

    // ⏳ Auto redirect after thank you
    setTimeout(() => {
      setShowSuccess(false);
      router.replace("/student/dashboard");
    }, 2000);

    // Reset form
    setRating(0);
    setFeedback("");
    setEmail("");
    setCategory("App");
  };

  return (
    <>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.replace("/student/dashboard")}
          >
            <Ionicons name="arrow-back" size={26} color="#000" />
          </TouchableOpacity>
          <Text style={styles.title}>Feedback</Text>
        </View>

        {/* Category */}
        <Text style={styles.sectionTitle}>Feedback Category</Text>
        <View style={styles.categoryRow}>
          {["App", "Food", "Delivery", "Subscription"].map((c) => (
            <TouchableOpacity
              key={c}
              style={[
                styles.categoryChip,
                category === c && styles.activeChip,
              ]}
              onPress={() => setCategory(c)}
            >
              <Text
                style={[
                  styles.chipText,
                  category === c && styles.activeChipText,
                ]}
              >
                {c}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Rating */}
        <Text style={styles.sectionTitle}>Rate Your Experience</Text>
        <View style={styles.starsRow}>
          {[1, 2, 3, 4, 5].map((star) => (
            <TouchableOpacity
              key={star}
              onPress={() => setRating(star)}
            >
              <Ionicons
                name={star <= rating ? "star" : "star-outline"}
                size={34}
                color={star <= rating ? "#f1c40f" : "#666"}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Email */}
        <Text style={styles.sectionTitle}>Your Email (optional)</Text>
        <TextInput
          style={styles.input}
          placeholder="example@email.com"
          value={email}
          onChangeText={setEmail}
        />

        {/* Feedback */}
        <Text style={styles.sectionTitle}>Write Feedback</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Tell us what you liked or disliked..."
          multiline
          numberOfLines={5}
          value={feedback}
          onChangeText={setFeedback}
        />

        {/* Submit */}
        <TouchableOpacity
          style={styles.button}
          onPress={submitFeedback}
        >
          <Text style={styles.buttonText}>
            Send Feedback
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* 🎉 SUCCESS MODAL */}
      <Modal
        visible={showSuccess}
        transparent
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.emoji}>💛</Text>
            <Text style={styles.modalTitle}>
              Thank you!
            </Text>
            <Text style={styles.modalText}>
              Your feedback made our day 😊{"\n"}
              We’ll keep improving for you!
            </Text>
          </View>
        </View>
      </Modal>
    </>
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

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 20,
  },

  categoryRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 10,
  },

  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ccc",
  },

  activeChip: {
    backgroundColor: "#000",
    borderColor: "#000",
  },

  chipText: {
    fontSize: 13,
    color: "#000",
  },

  activeChipText: {
    color: "#fff",
  },

  starsRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 10,
  },

  input: {
    backgroundColor: "#f1f1f1",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },

  textArea: {
    backgroundColor: "#f1f1f1",
    padding: 12,
    borderRadius: 10,
    height: 130,
    textAlignVertical: "top",
    marginTop: 10,
  },

  button: {
    backgroundColor: "#000",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 30,
  },

  buttonText: {
    textAlign: "center",
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  /* MODAL */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 20,
    alignItems: "center",
    width: "80%",
  },

  emoji: {
    fontSize: 40,
    marginBottom: 10,
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 8,
  },

  modalText: {
    fontSize: 14,
    textAlign: "center",
    opacity: 0.8,
  },
});
