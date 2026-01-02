// 📍 app/chef/menu/editToday.tsx
// Edit Today's Menu – HomeBite
// • Chef edits Lunch / Dinner
// • Single source: homebiteMenu
// • Changes reflect on Student side instantly

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import BackButton from "../../../components/BackButton";

import {
  homebiteMenu,
  updateTodayMenu,
  TodayDish,
  MealType,
} from "././../data/homebiteMenu";

export default function EditTodayMenu() {
  const { type } = useLocalSearchParams<{ type?: MealType }>();

  // Safe fallback
  const mealType: MealType = type === "dinner" ? "dinner" : "lunch";

  const [items, setItems] = useState<TodayDish[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  // Form fields
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [veg, setVeg] = useState(true);
  const [image, setImage] = useState("");

  /* ---------------- LOAD MENU ---------------- */
  useEffect(() => {
    setItems([...homebiteMenu.todayMenu[mealType]]);
  }, [mealType]);

  /* ---------------- HELPERS ---------------- */

  const resetForm = () => {
    setEditingIndex(null);
    setName("");
    setPrice("");
    setVeg(true);
    setImage("");
  };

  const startEdit = (index: number, item: TodayDish) => {
    setEditingIndex(index);
    setName(item.name);
    setPrice(String(item.price));
    setVeg(item.veg);
    setImage(item.image ?? "");
  };

  const saveItem = () => {
    if (!name || !price || editingIndex === null) return;

    const updated = [...items];
    updated[editingIndex] = {
      name,
      price: Number(price),
      veg,
      image: image || "https://via.placeholder.com/120",
    };

    setItems(updated);
    updateTodayMenu(mealType, updated);
    resetForm();
  };

  const addItem = () => {
    if (!name || !price) return;

    const updated = [
      ...items,
      {
        name,
        price: Number(price),
        veg,
        image: image || "https://via.placeholder.com/120",
      },
    ];

    setItems(updated);
    updateTodayMenu(mealType, updated);
    resetForm();
  };

  const deleteItem = (index: number) => {
    const updated = items.filter((_, i) => i !== index);
    setItems(updated);
    updateTodayMenu(mealType, updated);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <BackButton />

      {/* HEADER */}
      <Text style={styles.title}>
        Today’s {mealType === "lunch" ? "Lunch" : "Dinner"} Menu
      </Text>
      <Text style={styles.subtitle}>
        What students will see today
      </Text>

      {/* EMPTY STATE */}
      {items.length === 0 && (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>
            No dishes added yet
          </Text>
        </View>
      )}

      {/* DISH LIST */}
      {items.map((item, index) => (
        <View key={index} style={styles.card}>
          <Image
            source={{ uri: item.image || "https://via.placeholder.com/120" }}
            style={styles.img}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.dishName}>{item.name}</Text>
            <Text style={styles.price}>₹{item.price}</Text>

            <View
              style={[
                styles.vegBadge,
                { backgroundColor: item.veg ? "#DFF5EA" : "#FBE4E6" },
              ]}
            >
              <Text
                style={{
                  color: item.veg ? "#2E7D32" : "#C62828",
                  fontWeight: "700",
                }}
              >
                {item.veg ? "Veg" : "Non-Veg"}
              </Text>
            </View>
          </View>

          <View style={styles.btnCol}>
            <TouchableOpacity
              style={styles.editBtn}
              onPress={() => startEdit(index, item)}
            >
              <Text style={styles.btnText}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => deleteItem(index)}
            >
              <Text style={styles.btnText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      {/* FORM */}
      <Text style={styles.formTitle}>
        {editingIndex !== null ? "Edit Dish" : "Add New Dish"}
      </Text>

      <TextInput
        placeholder="Dish name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Price (₹)"
        style={styles.input}
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
      />

      <TextInput
        placeholder="Image URL (optional)"
        style={styles.input}
        value={image}
        onChangeText={setImage}
      />

      {/* VEG TOGGLE */}
      <View style={styles.toggleRow}>
        <TouchableOpacity
          onPress={() => setVeg(true)}
          style={[styles.toggleBtn, veg && styles.toggleActive]}
        >
          <Text style={styles.toggleText}>Veg</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setVeg(false)}
          style={[styles.toggleBtn, !veg && styles.toggleActive]}
        >
          <Text style={styles.toggleText}>Non-Veg</Text>
        </TouchableOpacity>
      </View>

      {/* SAVE */}
      <TouchableOpacity
        style={styles.saveBtn}
        onPress={editingIndex !== null ? saveItem : addItem}
      >
        <Text style={styles.saveText}>
          {editingIndex !== null ? "Save Changes" : "Add Dish"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: { backgroundColor: "#F6F4EF", padding: 20 },

  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#003B3B",
  },

  subtitle: {
    fontSize: 14,
    color: "#003B3B",
    opacity: 0.65,
    marginBottom: 20,
  },

  emptyBox: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 14,
    marginBottom: 16,
    alignItems: "center",
  },

  emptyText: {
    color: "#777",
    fontWeight: "600",
  },

  card: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },

  img: {
    width: 70,
    height: 70,
    borderRadius: 12,
    marginRight: 12,
  },

  dishName: {
    fontSize: 17,
    fontWeight: "700",
    color: "#003B3B",
  },

  price: {
    fontSize: 15,
    color: "#651422",
    marginTop: 4,
    fontWeight: "700",
  },

  vegBadge: {
    marginTop: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: "flex-start",
  },

  btnCol: {
    justifyContent: "space-between",
  },

  editBtn: {
    backgroundColor: "#007A7A",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 6,
  },

  deleteBtn: {
    backgroundColor: "#B3261E",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },

  btnText: {
    color: "white",
    fontWeight: "700",
    fontSize: 12,
  },

  formTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#003B3B",
    marginTop: 20,
    marginBottom: 12,
  },

  input: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#DADADA",
  },

  toggleRow: {
    flexDirection: "row",
    marginBottom: 20,
  },

  toggleBtn: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#ddd",
    marginRight: 10,
    alignItems: "center",
  },

  toggleActive: {
    backgroundColor: "#007A7A",
  },

  toggleText: {
    color: "white",
    fontWeight: "700",
  },

  saveBtn: {
    backgroundColor: "#651422",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 50,
  },

  saveText: {
    color: "white",
    fontSize: 16,
    fontWeight: "800",
  },
});
