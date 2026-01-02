import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import BackButton from "../../components/BackButton";

import {
  getRestaurant,
  updateRestaurant,
} from "./data/chefRestaurant";
import type { ChefRestaurant } from "./data/chefRestaurant";

export default function ChefProfile() {
  const router = useRouter();

  /* ---------------- RESTAURANT STATE ---------------- */

  const [restaurant, setRestaurant] = useState<ChefRestaurant>({
    id: "homebite",
    chefName: "",
    chefBio: "",
    restaurantName: "",
    description: "",
    cuisine: "",
    address: "",
    phone: "",
    openingTime: "",
    closingTime: "",
    image: "",
    chefImage: "",
  });

  useEffect(() => {
    setRestaurant(getRestaurant());
  }, []);

  /* ---------------- EDIT MODAL ---------------- */

  const [editVisible, setEditVisible] = useState(false);
  const [form, setForm] = useState<ChefRestaurant>(restaurant);

  const openEdit = () => {
    setForm(restaurant);
    setEditVisible(true);
  };

  const saveChanges = () => {
    updateRestaurant(form);
    setRestaurant(form);
    setEditVisible(false);
    Alert.alert("Saved", "Restaurant details updated successfully.");
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <BackButton />

      {/* ---------------- HEADER ---------------- */}
      <View style={styles.header}>
        <Image
          source={require("../../assets/images/newimages/chef.png")}
          style={styles.avatar}
        />

        <Text style={styles.name}>{restaurant.chefName}</Text>
        <Text style={styles.tagline}>{restaurant.chefBio}</Text>
      </View>

      {/* ---------------- RESTAURANT CARD ---------------- */}
      <View style={styles.card}>
        <View style={styles.rowBetween}>
          <Text style={styles.cardTitle}>
            {restaurant.restaurantName}
          </Text>

          <TouchableOpacity onPress={openEdit}>
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.info}>
          <Text style={styles.bold}>Cuisine:</Text> {restaurant.cuisine}
        </Text>
        <Text style={styles.info}>
          <Text style={styles.bold}>Description:</Text>{" "}
          {restaurant.description}
        </Text>
        <Text style={styles.info}>
          <Text style={styles.bold}>Address:</Text> {restaurant.address}
        </Text>
        <Text style={styles.info}>
          <Text style={styles.bold}>Phone:</Text> {restaurant.phone}
        </Text>
        <Text style={styles.info}>
          <Text style={styles.bold}>Timings:</Text>{" "}
          {restaurant.openingTime} – {restaurant.closingTime}
        </Text>
      </View>

      {/* ---------------- LOGOUT ---------------- */}
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() => router.push("/chef/logout")}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      {/* ---------------- EDIT MODAL ---------------- */}
      <Modal visible={editVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Edit HomeBite</Text>

            {[
              { key: "restaurantName", label: "Restaurant Name" },
              { key: "cuisine", label: "Cuisine" },
              { key: "description", label: "Description" },
              { key: "address", label: "Address" },
              { key: "phone", label: "Phone" },
              { key: "openingTime", label: "Opening Time" },
              { key: "closingTime", label: "Closing Time" },
            ].map((f) => (
              <TextInput
                key={f.key}
                placeholder={f.label}
                style={styles.input}
                value={(form as any)[f.key]}
                onChangeText={(t) =>
                  setForm({ ...form, [f.key]: t })
                }
              />
            ))}

            <View style={styles.modalRow}>
              <TouchableOpacity
                style={[styles.modalBtn, styles.cancelBtn]}
                onPress={() => setEditVisible(false)}
              >
                <Text>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalBtn, styles.saveBtn]}
                onPress={saveChanges}
              >
                <Text style={{ color: "white", fontWeight: "700" }}>
                  Save
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F6F4EF", padding: 20 },

  header: { alignItems: "center", marginBottom: 20 },

  avatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 12 },

  name: { fontSize: 24, fontWeight: "800", color: "#003B3B" },

  tagline: { fontSize: 14, opacity: 0.7, marginTop: 4, textAlign: "center" },

  card: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },

  cardTitle: { fontSize: 18, fontWeight: "800", color: "#003B3B" },

  info: { fontSize: 14, marginTop: 6, opacity: 0.8 },

  bold: { fontWeight: "700", color: "#003B3B" },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  editText: { color: "#007A7A", fontWeight: "700" },

  logoutBtn: {
    backgroundColor: "#003B3B",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },

  logoutText: { color: "white", fontSize: 16, fontWeight: "800" },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    padding: 20,
  },

  modalBox: { backgroundColor: "white", borderRadius: 18, padding: 20 },

  modalTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#003B3B",
    marginBottom: 14,
  },

  input: {
    backgroundColor: "#F6F4EF",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#DDD",
  },

  modalRow: { flexDirection: "row", marginTop: 10 },

  modalBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },

  cancelBtn: { backgroundColor: "#DDD", marginRight: 10 },

  saveBtn: { backgroundColor: "#003B3B" },
});
