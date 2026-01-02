import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

import {
  getDishById,
  updateDish,
  Dish,
  MealCategory,
} from "../../data/chefMenu";
import BackButton from "../../../components/BackButton";

export default function EditDishScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const dishId = Number(id);

  // -----------------------------
  // STATE
  // -----------------------------

  const [loading, setLoading] = useState(true);
  const [dish, setDish] = useState<Dish | null>(null);

  // form fields
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] =
    useState<MealCategory>("Lunch");
  const [image, setImage] = useState("");
  const [veg, setVeg] = useState(true);
  const [todaySpecial, setTodaySpecial] = useState(false);

  // -----------------------------
  // LOAD DISH (ASYNC)
  // -----------------------------

  useEffect(() => {
    let mounted = true;

    const loadDish = async () => {
      try {
        const found = await getDishById(dishId);

        if (!mounted) return;

        if (!found) {
          setDish(null);
        } else {
          setDish(found);

          // fill form
          setName(found.name);
          setDesc(found.description);
          setPrice(String(found.price));
          setCategory(found.category);
          setImage(found.image || "");
          setVeg(found.veg);
          setTodaySpecial(found.todaySpecial);
        }
      } catch (err) {
        console.error("Failed to load dish", err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    if (!Number.isNaN(dishId)) {
      loadDish();
    } else {
      setLoading(false);
      setDish(null);
    }

    return () => {
      mounted = false;
    };
  }, [dishId]);

  // -----------------------------
  // SAVE
  // -----------------------------

  const handleSave = async () => {
    if (!name.trim() || !price.trim()) {
      Alert.alert(
        "Missing fields",
        "Name and price are required"
      );
      return;
    }

    try {
      await updateDish(dishId, {
        name: name.trim(),
        description: desc.trim(),
        price: Number(price),
        category,
        image,
        veg,
        todaySpecial,
      });

      router.replace("/chef/menu");
    } catch (err) {
      Alert.alert("Error", "Failed to save dish");
    }
  };

  // -----------------------------
  // UI STATES
  // -----------------------------

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!dish) {
    return (
      <View style={styles.center}>
        <BackButton />
        <Text style={{ marginTop: 20 }}>
          Dish not found
        </Text>
      </View>
    );
  }

  // -----------------------------
  // RENDER
  // -----------------------------

  return (
    <ScrollView style={styles.container}>
      <BackButton />

      <Text style={styles.title}>Edit Dish</Text>

      <Text style={styles.label}>Dish Name *</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Description *</Text>
      <TextInput
        style={[styles.input, { height: 80 }]}
        value={desc}
        onChangeText={setDesc}
        multiline
      />

      <Text style={styles.label}>Price (₹) *</Text>
      <TextInput
        style={styles.input}
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Category</Text>
      <View style={styles.row}>
        {(["Breakfast", "Lunch", "Dinner"] as MealCategory[]).map(
          (cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.chip,
                category === cat && styles.chipActive,
              ]}
              onPress={() => setCategory(cat)}
            >
              <Text
                style={[
                  styles.chipText,
                  category === cat &&
                    styles.chipTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          )
        )}
      </View>

      <Text style={styles.label}>Image URL</Text>
      <TextInput
        style={styles.input}
        value={image}
        onChangeText={setImage}
      />

      <Text style={styles.label}>Type</Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={[
            styles.typeBtn,
            veg && styles.typeBtnActive,
          ]}
          onPress={() => setVeg(true)}
        >
          <Text
            style={[
              styles.typeText,
              veg && styles.typeTextActive,
            ]}
          >
            Veg
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.typeBtn,
            !veg && styles.typeBtnActive,
          ]}
          onPress={() => setVeg(false)}
        >
          <Text
            style={[
              styles.typeText,
              !veg && styles.typeTextActive,
            ]}
          >
            Non-Veg
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Today Special</Text>
      <TouchableOpacity
        style={[
          styles.typeBtn,
          todaySpecial && styles.typeBtnActive,
        ]}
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

      <TouchableOpacity
        style={styles.saveBtn}
        onPress={handleSave}
      >
        <Text style={styles.saveText}>
          Save Changes
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// -----------------------------
// STYLES
// -----------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 10,
    marginTop: 5,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10,
  },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "#eee",
    marginRight: 10,
    marginBottom: 8,
  },
  chipActive: {
    backgroundColor: "#ff9800",
  },
  chipText: {
    color: "#555",
  },
  chipTextActive: {
    color: "#fff",
    fontWeight: "700",
  },
  typeBtn: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    backgroundColor: "#eee",
    borderRadius: 20,
    marginRight: 12,
    marginTop: 8,
  },
  typeBtnActive: {
    backgroundColor: "#2196f3",
  },
  typeText: {
    color: "#444",
    fontWeight: "600",
  },
  typeTextActive: {
    color: "#fff",
  },
  saveBtn: {
    backgroundColor: "#4caf50",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 30,
    marginBottom: 40,
  },
  saveText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 18,
  },
});
