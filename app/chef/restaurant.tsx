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
import { getDishes, updateDish } from "../chef/data/chefMenu";
import BackButton from "../../components/BackButton";

export default function EditDish() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const dishId = Number(id);

  const dish = getDishes().find((d) => d.id === dishId);

  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Lunch");
  const [veg, setVeg] = useState(true);
  const [todaySpecial, setTodaySpecial] = useState(false);
  const [image, setImage] = useState("");

  // LOAD DISH
  useEffect(() => {
    if (!dish) return;

    setName(dish.name);
    setDesc(dish.description);
    setPrice(String(dish.price));
    setCategory(dish.category);
    setVeg(dish.veg);
    setTodaySpecial(dish.todaySpecial);
    setImage(dish.image);
  }, [dish]);

  if (!dish) {
    return (
      <View style={styles.center}>
        <Text>Dish not found!</Text>
      </View>
    );
  }

  // ⭐ IMAGE PICKER
  const pickImage = async () => {
    const { status } =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Permission Needed", "Please allow gallery access.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setImage(uri); // ⭐ local URI saved
    }
  };

  const handleSave = () => {
    if (!name || !desc || !price) {
      Alert.alert("Missing Fields", "Please fill all required fields.");
      return;
    }

    updateDish(dish.id, {
      name,
      description: desc,
      price: Number(price),
      category,
      veg,
      todaySpecial,
      image, // ⭐ updated local URI
    });

    Alert.alert("Success", "Dish updated successfully!", [
      {
        text: "OK",
        onPress: () => router.replace("/chef/menu"),
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Edit Dish</Text>

      {/* IMAGE PREVIEW */}
      <Text style={styles.label}>Dish Image *</Text>

      {image !== "" && (
        <Image
          source={{ uri: image }}
          style={{
            width: "100%",
            height: 200,
            borderRadius: 12,
            marginBottom: 10,
          }}
        />
      )}

      <TouchableOpacity style={styles.imageBtn} onPress={pickImage}>
        <Text style={styles.imageBtnText}>
          {image ? "Change Image" : "Select Image"}
        </Text>
      </TouchableOpacity>

      {/* NAME */}
      <Text style={styles.label}>Dish Name *</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      {/* DESCRIPTION */}
      <Text style={styles.label}>Description *</Text>
      <TextInput
        style={[styles.input, { height: 80 }]}
        value={desc}
        onChangeText={setDesc}
        multiline
      />

      {/* PRICE */}
      <Text style={styles.label}>Price *</Text>
      <TextInput
        style={styles.input}
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
      />

      {/* CATEGORY */}
      <Text style={styles.label}>Category *</Text>
      <View style={styles.categoryRow}>
        {["Breakfast", "Lunch", "Dinner"].map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.catBtn,
              category === cat && styles.catBtnActive,
            ]}
            onPress={() => setCategory(cat)}
          >
            <Text
              style={[
                styles.catText,
                category === cat && styles.catTextActive,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* VEG/NON-VEG */}
      <Text style={styles.label}>Type *</Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.typeBtn, veg && styles.typeBtnActive]}
          onPress={() => setVeg(true)}
        >
          <Text style={[styles.typeText, veg && styles.typeTextActive]}>
            Veg
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.typeBtn, !veg && styles.typeBtnActive]}
          onPress={() => setVeg(false)}
        >
          <Text style={[styles.typeText, !veg && styles.typeTextActive]}>
            Non-Veg
          </Text>
        </TouchableOpacity>
      </View>

      {/* TODAY SPECIAL */}
      <Text style={styles.label}>Today's Special?</Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.typeBtn, todaySpecial && styles.typeBtnActive]}
          onPress={() => setTodaySpecial(!todaySpecial)}
        >
          <Text
            style={[
              styles.typeText,
              todaySpecial && styles.typeTextActive,
            ]}
          >
            {todaySpecial ? "Yes" : "No"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* SAVE BUTTON */}
      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveText}>Save Changes</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// ---------------- STYLES ----------------

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#fff" },

  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  title: { fontSize: 26, fontWeight: "700", marginBottom: 20 },

  label: { fontSize: 16, fontWeight: "600", marginTop: 15 },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 10,
    marginTop: 5,
  },

  imageBtn: {
    backgroundColor: "#ffa726",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
  },

  imageBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },

  categoryRow: { flexDirection: "row", marginTop: 10 },

  catBtn: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    backgroundColor: "#eee",
    borderRadius: 20,
    marginRight: 10,
  },

  catBtnActive: { backgroundColor: "#ff9800" },

  catText: { color: "#555", fontWeight: "500" },

  catTextActive: { color: "#fff" },

  row: { flexDirection: "row", marginTop: 10 },

  typeBtn: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    backgroundColor: "#eee",
    borderRadius: 20,
    marginRight: 12,
  },

  typeBtnActive: { backgroundColor: "#2196f3" },

  typeText: { color: "#444", fontWeight: "600" },

  typeTextActive: { color: "#fff" },

  saveBtn: {
    backgroundColor: "#4caf50",
    padding: 14,
    borderRadius: 12,
    marginTop: 30,
    alignItems: "center",
  },

  saveText: { color: "#fff", fontWeight: "700", fontSize: 17 },
});
