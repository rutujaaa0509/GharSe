/**
 * Chef – Edit Dish Screen
 * Path: app/chef/menu/[id].tsx
 */

import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Image,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";

import BackButton from "../../../components/BackButton";
import { getDishById, updateDish } from "./../data/chefMenu";

/* ---------------- COMPONENT ---------------- */

export default function EditDish() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const dishId = Number(id);

  /* ---------- STATE ---------- */
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] =
    useState<"Breakfast" | "Lunch" | "Dinner">("Lunch");
  const [veg, setVeg] = useState(true);
  const [todaySpecial, setTodaySpecial] = useState(false);
  const [image, setImage] = useState("");

  /* ---------- LOAD DISH (ASYNC FIX) ---------- */
  useEffect(() => {
    const loadDish = async () => {
      const dish = await getDishById(dishId);

      if (!dish) {
        Alert.alert("Dish not found");
        router.back();
        return;
      }

      setName(dish.name);
      setDesc(dish.description);
      setPrice(String(dish.price));
      setCategory(dish.category);
      setVeg(dish.veg);
      setTodaySpecial(dish.todaySpecial);
      setImage(dish.image);

      setLoading(false);
    };

    loadDish();
  }, [dishId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading...</Text>
      </View>
    );
  }

  /* ---------- IMAGE PICKER ---------- */
  const pickImage = async () => {
    const { status } =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Permission Required", "Allow gallery access.");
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

  /* ---------- SAVE ---------- */
  const handleSave = async () => {
    if (!name || !desc || !price) {
      Alert.alert("Incomplete", "Please fill all required fields.");
      return;
    }

    await updateDish(dishId, {
    name,
    description: desc,
    price: Number(price),
    category,
    veg,
    todaySpecial,
    image,
  });

  router.replace("/chef/menu/dishes");
  };


  /* ---------------- UI ---------------- */

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <BackButton />

      <Text style={styles.title}>Edit Dish</Text>
      <Text style={styles.subtitle}>
        Update dish details shown in your menu
      </Text>

      {/* IMAGE */}
      {image !== "" && (
        <Image source={{ uri: image }} style={styles.image} />
      )}

      <TouchableOpacity style={styles.imageBtn} onPress={pickImage}>
        <Text style={styles.imageBtnText}>
          {image ? "Change Image" : "Select Image"}
        </Text>
      </TouchableOpacity>

      {/* NAME */}
      <Text style={styles.label}>Dish Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Dish name"
      />

      {/* DESCRIPTION */}
      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, { height: 90 }]}
        value={desc}
        onChangeText={setDesc}
        placeholder="Short description for customers"
        multiline
      />

      {/* PRICE */}
      <Text style={styles.label}>Price (₹)</Text>
      <TextInput
        style={styles.input}
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        placeholder="e.g. 80"
      />

      {/* CATEGORY */}
      <Text style={styles.label}>Meal Type</Text>
      <View style={styles.row}>
        {["Breakfast", "Lunch", "Dinner"].map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.pill,
              category === cat && styles.pillActive,
            ]}
            onPress={() => setCategory(cat as any)}
          >
            <Text
              style={[
                styles.pillText,
                category === cat && styles.pillTextActive,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* VEG / NON-VEG */}
      <Text style={styles.label}>Type</Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.pill, veg && styles.pillActive]}
          onPress={() => setVeg(true)}
        >
          <Text
            style={[
              styles.pillText,
              veg && styles.pillTextActive,
            ]}
          >
            Veg
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.pill, !veg && styles.pillActive]}
          onPress={() => setVeg(false)}
        >
          <Text
            style={[
              styles.pillText,
              !veg && styles.pillTextActive,
            ]}
          >
            Non-Veg
          </Text>
        </TouchableOpacity>
      </View>

      {/* TODAY SPECIAL */}
      <Text style={styles.label}>Today’s Special</Text>
      <TouchableOpacity
        style={[
          styles.specialBtn,
          todaySpecial && styles.specialActive,
        ]}
        onPress={() => setTodaySpecial(!todaySpecial)}
      >
        <Text
          style={[
            styles.specialText,
            todaySpecial && styles.specialTextActive,
          ]}
        >
          {todaySpecial ? "Marked as Special ⭐" : "Mark as Special"}
        </Text>
      </TouchableOpacity>

      {/* SAVE */}
      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveText}>Save Changes</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#F6F4EF",
    flex: 1,
  },

  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#003B3B",
  },

  subtitle: {
    fontSize: 14,
    color: "#003B3B",
    opacity: 0.6,
    marginBottom: 20,
  },

  image: {
    width: "100%",
    height: 200,
    borderRadius: 16,
    marginBottom: 12,
  },

  imageBtn: {
    backgroundColor: "#007A7A",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },

  imageBtnText: {
    color: "white",
    fontWeight: "700",
    fontSize: 15,
  },

  label: {
    fontSize: 14,
    fontWeight: "700",
    marginTop: 16,
    color: "#003B3B",
  },

  input: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#DADADA",
    marginTop: 6,
  },

  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10,
  },

  pill: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: "#E0E6E7",
    marginRight: 10,
    marginTop: 6,
  },

  pillActive: {
    backgroundColor: "#007A7A",
  },

  pillText: {
    fontWeight: "700",
    color: "#003B3B",
  },

  pillTextActive: {
    color: "white",
  },

  specialBtn: {
    padding: 12,
    borderRadius: 20,
    backgroundColor: "#E0E6E7",
    alignSelf: "flex-start",
    marginTop: 8,
  },

  specialActive: {
    backgroundColor: "#FFE082",
  },

  specialText: {
    fontWeight: "700",
    color: "#003B3B",
  },

  specialTextActive: {
    color: "#5D4037",
  },

  saveBtn: {
    backgroundColor: "#651422",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 30,
    marginBottom: 40,
  },

  saveText: {
    color: "white",
    fontWeight: "800",
    fontSize: 16,
  },
});
