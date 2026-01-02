/**
 * Chef – Add Dish Screen (FINAL – STABLE)
 * Path: app/chef/menu/add.tsx
 */

import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";
import { useCallback } from "react";

import BackButton from "../../../components/BackButton";
import { addDish, getDishes } from "../data/chefMenu";

/* ---------------- CONSTANTS ---------------- */

const WEEKLY_KEY = "CHEF_WEEKLY_MENU_HOMEBITE";
const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

/* ---------------- COMPONENT ---------------- */

export default function AddDish() {
  const router = useRouter();

  /* FORM STATE */
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] =
    useState<"Breakfast" | "Lunch" | "Dinner">("Lunch");
  const [veg, setVeg] = useState(true);
  const [todaySpecial, setTodaySpecial] = useState(false);
  const [image, setImage] = useState("");

  /* UI STATE */
  const [saved, setSaved] = useState(false);



  useFocusEffect(
  useCallback(() => {
    // Reset form when screen is focused
    setName("");
    setDesc("");
    setPrice("");
    setCategory("Lunch");
    setVeg(true);
    setTodaySpecial(false);
    setImage("");
    setSaved(false);
  }, [])
);




  /* IMAGE PICKER */
  const pickImage = async () => {
    const { status } =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Permission required");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.9,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  /* SAVE DISH */
  const handleSave = async () => {
    if (!name || !desc || !price || !image) {
      Alert.alert("Fill all fields");
      return;
    }

    const dishes = getDishes();

    const newDish = {
      name,
      description: desc,
      price: Number(price),
      category,
      image,
      veg,
      todaySpecial,
    };

    addDish(newDish);
    await syncWeeklyMenu(newDish);

    setSaved(true);

    setTimeout(() => {
      router.replace("/chef/menu/dishes");
    }, 900);
  };

  /* WEEKLY SYNC */
  const syncWeeklyMenu = async (dish: any) => {
    const raw = await AsyncStorage.getItem(WEEKLY_KEY);

    const weekly = raw
      ? JSON.parse(raw)
      : DAYS.reduce((a: any, d) => {
          a[d] = { lunch: [], dinner: [] };
          return a;
        }, {});

    const today = new Date().toLocaleDateString("en-US", {
      weekday: "long",
    });

    if (dish.category === "Lunch") weekly[today].lunch.push(dish.name);
    if (dish.category === "Dinner") weekly[today].dinner.push(dish.name);

    await AsyncStorage.setItem(WEEKLY_KEY, JSON.stringify(weekly));
  };

  /* UI */
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: 20, paddingBottom: 160 }}
        style={styles.container}
      >
        <BackButton />

        <Text style={styles.title}>Add New Dish</Text>

        <Text style={styles.label}>Dish Image *</Text>
        {image !== "" && (
          <Image source={{ uri: image }} style={styles.previewImg} />
        )}
        <TouchableOpacity style={styles.btn} onPress={pickImage}>
          <Text style={styles.btnText}>
            {image ? "Change Image" : "Select Image"}
          </Text>
        </TouchableOpacity>

        <Text style={styles.label}>Dish Name *</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} />

        <Text style={styles.label}>Description *</Text>
        <TextInput
          style={[styles.input, { height: 80 }]}
          value={desc}
          onChangeText={setDesc}
          multiline
        />

        <Text style={styles.label}>Price *</Text>
        <TextInput
          style={styles.input}
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Meal Type *</Text>
        <View style={styles.row}>
          {["Breakfast", "Lunch", "Dinner"].map((c) => (
            <TouchableOpacity
              key={c}
              style={[styles.pill, category === c && styles.pillActive]}
              onPress={() => setCategory(c as any)}
            >
              <Text
                style={[
                  styles.pillText,
                  category === c && styles.pillTextActive,
                ]}
              >
                {c}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Type *</Text>
        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.pill, veg && styles.pillActive]}
            onPress={() => setVeg(true)}
          >
            <Text style={styles.pillText}>Veg</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.pill, !veg && styles.pillActive]}
            onPress={() => setVeg(false)}
          >
            <Text style={styles.pillText}>Non-Veg</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* FIXED SAVE BUTTON */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave} disabled = {saved} >
          <Text style={styles.saveText}>Save Dish</Text>
        </TouchableOpacity>
      </View>

      {/* SAVED ANIMATION */}
      {saved && (
        <View style={styles.overlay}>
          <View style={styles.savedBox}>
            <Text style={styles.tick}>✓</Text>
            <Text style={styles.savedText}>Saved</Text>
          </View>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: { backgroundColor: "#F6F4EF" },
  title: { fontSize: 26, fontWeight: "800", marginBottom: 20 },
  label: { fontWeight: "700", marginTop: 14 },
  input: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 12,
    marginTop: 6,
  },
  previewImg: { width: "100%", height: 290, borderRadius: 14 },
  btn: {
    backgroundColor: "#003B3B",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginVertical: 10,
  },
  btnText: { color: "white", fontWeight: "700" },
  row: { flexDirection: "row", marginTop: 10 },
  pill: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: "#E0E0E0",
    borderRadius: 20,
    marginRight: 10,
  },
  pillActive: { backgroundColor: "#007A7A" },
  pillText: { fontWeight: "700" },
  pillTextActive: { color: "white" },

  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: "#F6F4EF",
  },
  saveBtn: {
    backgroundColor: "#003B3B",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  saveText: { color: "white", fontWeight: "800", fontSize: 16 },

  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.25)",
    justifyContent: "center",
    alignItems: "center",
  },
  savedBox: {
    backgroundColor: "white",
    padding: 30,
    borderRadius: 20,
    alignItems: "center",
  },
  tick: { fontSize: 48, fontWeight: "900", color: "#2E7D32" },
  savedText: { fontSize: 20, fontWeight: "800" },
});
