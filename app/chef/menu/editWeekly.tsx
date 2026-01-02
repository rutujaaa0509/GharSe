// 📍 app/chef/menu/editWeekly.tsx
// Weekly Menu Editor (HomeBite)
// Chef updates weekly dishes (Lunch / Dinner)
// Changes reflect on student side

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";

import BackButton from "../../../components/BackButton";
import {
  homebiteMenu,
  updateWeeklyMenu,
  WeekDay,
  MealType,
} from "././../data/homebiteMenu";

/* ---------------- DAY IMAGES ---------------- */

const dayImages: Record<WeekDay, any> = {
  Monday: require("../../../assets/images/week/homebite_monday.jpg"),
  Tuesday: require("../../../assets/images/week/homebite_tue.jpg"),
  Wednesday: require("../../../assets/images/week/homebite_wed.jpg"),
  Thursday: require("../../../assets/images/week/homebite_thrus.jpg"),
  Friday: require("../../../assets/images/week/homebite_fri.jpg"),
  Saturday: require("../../../assets/images/week/homebite_sat.jpg"),
  Sunday: require("../../../assets/images/week/homebite_sun.webp"),
};

export default function EditWeeklyMenu() {
  const [selectedDay, setSelectedDay] = useState<WeekDay>("Monday");
  const [mealType, setMealType] = useState<MealType>("lunch");

  const [dishes, setDishes] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  /* ---------------- LOAD MENU ---------------- */

  useEffect(() => {
    setDishes([...homebiteMenu.weeklyMenu[selectedDay][mealType]]);
  }, [selectedDay, mealType]);

  /* ---------------- ACTIONS ---------------- */

  const startEdit = (index: number, dish: string) => {
    setEditingIndex(index);
    setInput(dish);
  };

  const saveEdit = () => {
    if (!input.trim()) return;

    const updated = [...dishes];
    updated[editingIndex!] = input.trim();

    setDishes(updated);
    updateWeeklyMenu(selectedDay, mealType, updated);

    setEditingIndex(null);
    setInput("");
  };

  const addDish = () => {
    if (!input.trim()) return;

    const updated = [...dishes, input.trim()];
    setDishes(updated);
    updateWeeklyMenu(selectedDay, mealType, updated);

    setInput("");
  };

  const deleteDish = (index: number) => {
    const updated = dishes.filter((_, i) => i !== index);
    setDishes(updated);
    updateWeeklyMenu(selectedDay, mealType, updated);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <BackButton />

      <Text style={styles.title}>Weekly Menu Planner</Text>
      <Text style={styles.subtitle}>
        Update HomeBite’s menu for each day
      </Text>

      {/* DAY SELECTOR */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {(Object.keys(homebiteMenu.weeklyMenu) as WeekDay[]).map((day) => (
          <TouchableOpacity
            key={day}
            style={[
              styles.dayPill,
              selectedDay === day && styles.dayPillActive,
            ]}
            onPress={() => setSelectedDay(day)}
          >
            <Text
              style={[
                styles.dayText,
                selectedDay === day && styles.dayTextActive,
              ]}
            >
              {day}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* IMAGE */}
      <View style={styles.imageCard}>
        <Image source={dayImages[selectedDay]} style={styles.banner} />
        <Text style={styles.imageLabel}>{selectedDay}</Text>
      </View>

      {/* MEAL TYPE */}
      <View style={styles.toggleRow}>
        {(["lunch", "dinner"] as MealType[]).map((type) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.toggleBtn,
              mealType === type && styles.toggleActive,
            ]}
            onPress={() => setMealType(type)}
          >
            <Text
              style={[
                styles.toggleText,
                mealType === type && styles.toggleTextActive,
              ]}
            >
              {type.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* DISH LIST */}
      {dishes.map((dish, index) => (
        <View key={index} style={styles.dishCard}>
          <Text style={styles.dishName}>{dish}</Text>

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.editBtn}
              onPress={() => startEdit(index, dish)}
            >
              <Text style={styles.actionText}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => deleteDish(index)}
            >
              <Text style={styles.actionText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      {/* ADD / EDIT */}
      <TextInput
        placeholder="Enter dish name"
        value={input}
        onChangeText={setInput}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.saveBtn}
        onPress={editingIndex !== null ? saveEdit : addDish}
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

  title: { fontSize: 26, fontWeight: "800", color: "#003B3B" },
  subtitle: { opacity: 0.65, marginBottom: 16 },

  dayPill: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: "#E0E0E0",
    marginRight: 10,
  },
  dayPillActive: { backgroundColor: "#003B3B" },
  dayText: { fontWeight: "700", color: "#555" },
  dayTextActive: { color: "white" },

  imageCard: { marginTop: 16, borderRadius: 18, overflow: "hidden" },
  banner: { width: "100%", height: 300 },
  imageLabel: {
    position: "absolute",
    bottom: 12,
    left: 12,
    color: "white",
    fontWeight: "800",
    fontSize: 18,
  },

  toggleRow: { flexDirection: "row", marginTop: 16 },
  toggleBtn: {
    flex: 1,
    padding: 12,
    backgroundColor: "#ddd",
    marginRight: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  toggleActive: { backgroundColor: "#007A7A" },
  toggleText: { fontWeight: "700" },
  toggleTextActive: { color: "white" },

  dishCard: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 14,
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dishName: { fontWeight: "700", color: "#003B3B", flex: 1 },

  actions: { flexDirection: "row", gap: 10 },
  editBtn: { backgroundColor: "#007A7A", padding: 8, borderRadius: 8 },
  deleteBtn: { backgroundColor: "#B3261E", padding: 8, borderRadius: 8 },
  actionText: { color: "white", fontWeight: "700", fontSize: 12 },

  input: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 12,
    marginTop: 16,
    borderWidth: 1,
    borderColor: "#DADADA",
  },

  saveBtn: {
    backgroundColor: "#651422",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 12,
    marginBottom: 40,
  },
  saveText: { color: "white", fontWeight: "800", fontSize: 16 },
});
