// 📂 gharse-app/app/components/MenuDropdown.tsx

import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

type MenuProps = {
  visible: boolean;
  onClose: () => void;
};

export default function MenuDropdown({ visible, onClose }: MenuProps) {
  const router = useRouter();

  if (!visible) return null;

  const handlePress = (route: string) => {
    onClose();
    router.replace(route as any);
  };

  return (
    <View style={styles.overlayContainer}>
      {/* Close menu when clicking outside */}
      <Pressable style={styles.overlay} onPress={onClose} />

      {/* Menu Box */}
      <View style={styles.menuBox}>

        <TouchableOpacity
          style={styles.item}
          onPress={() => handlePress("/student/contact-us")}
        >
          <Feather name="phone" size={20} color="#333" />
          <Text style={styles.text}>Contact Us</Text>
        </TouchableOpacity>

        

        

        {/* ⭐ UPDATED → My Subscription opens subscription-info */}
        <TouchableOpacity
          style={styles.item}
          onPress={() => handlePress("/student/subscription-info")}
        >
          <Feather name="credit-card" size={20} color="#333" />
          <Text style={styles.text}>My Subscription</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.item}
          onPress={() => handlePress("/student/customer-care")}
        >
          <Feather name="headphones" size={20} color="#333" />
          <Text style={styles.text}>Customer Care</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.item}
          onPress={() => handlePress("/student/feedback")}
        >
          <Feather name="edit-3" size={20} color="#333" />
          <Text style={styles.text}>Feedback</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.item}
          onPress={() => handlePress("/student/terms")}
        >
          <Feather name="file-text" size={20} color="#333" />
          <Text style={styles.text}>Terms & Conditions</Text>
        </TouchableOpacity>

        {/* LOGOUT */}
        <TouchableOpacity
          style={styles.item}
          onPress={async () => {
            onClose();
            await AsyncStorage.clear();
            router.replace("/");
          }}
        >
          <Feather name="log-out" size={20} color="#333" />
          <Text style={styles.text}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlayContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 999,
  },

  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.0)",
  },

  menuBox: {
    position: "absolute",
    top: 60,
    right: 15,
    backgroundColor: "#fff",
    width: 230,
    borderRadius: 10,
    paddingVertical: 10,
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },

  text: {
    marginLeft: 10,
    fontSize: 15,
    color: "#333",
    fontWeight: "500",
  },
});
