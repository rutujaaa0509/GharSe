import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { Feather } from "@expo/vector-icons";

import BackButton from "../../../components/BackButton";
import {
  getDishes,
  deleteDish,
  Dish,
} from "./../data/chefMenu";

export default function DishesScreen() {
  const router = useRouter();
  const [dishes, setDishes] = useState<Dish[]>([]);

  const loadDishes = async () => {
    const data = await getDishes();
    setDishes(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadDishes();
    }, [])
  );

  const handleDelete = (id: number) => {
    Alert.alert(
      "Delete Dish",
      "Are you sure?",
      [
        { text: "Cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await deleteDish(id);
            loadDishes();
          },
        },
      ]
    );
  };

  const renderItem = ({ item }: { item: Dish }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.meta}>
          {item.category} • ₹{item.price}
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => router.push(`/chef/menu/${item.id}`)}
        style={styles.iconBtn}
      >
        <Feather name="edit-2" size={18} color="#007A7A" />
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => handleDelete(item.id)}
        style={styles.iconBtn}
      >
        <Feather name="trash-2" size={18} color="#C62828" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <BackButton />
      <Text style={styles.title}>Your Dishes</Text>

      {dishes.length === 0 ? (
        <Text style={styles.empty}>No dishes added</Text>
      ) : (
        <FlatList
          data={dishes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 120 }}
        />
      )}

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => router.push("/chef/menu/add")}
      >
        <Text style={styles.addText}>＋ Add Dish</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F6F4EF", padding: 16 },
  title: { fontSize: 30, fontWeight: "800", marginVertical: 26 },
  card: {
    backgroundColor: "white",
    borderRadius: 14,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 12,
  },
  name: { fontWeight: "800", fontSize: 16 },
  meta: { fontSize: 12, opacity: 0.7 },
  iconBtn: { padding: 8 },
  empty: {
    textAlign: "center",
    marginTop: 80,
    opacity: 0.9,
    fontSize: 16,
  },
  addBtn: {
    position: "absolute",
    bottom: 20,
    right: 20,
    backgroundColor: "#003B3B",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 30,
  },
  addText: { color: "white", fontWeight: "800", fontSize: 16 },
});
