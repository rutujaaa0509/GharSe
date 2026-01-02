// 📍 app/logout.tsx
// Logout Screen
// - Shows confirmation modal before logout
// - Clears local session data
// - Redirects to home screen
// - Demo-safe (no backend)

import React, { useState } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LogoutScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [modalVisible] = useState(true);

  const confirmLogout = async () => {
    setLoading(true);

    // Clear all demo data
    await AsyncStorage.clear();

    // Redirect to home (index.tsx)
    router.replace("/");
  };

  return (
    <View style={styles.center}>
      {/* CONFIRMATION MODAL */}
      <Modal transparent visible animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.question}>
              Are you sure you want to logout?
            </Text>

            <View style={styles.row}>
              {/* CANCEL */}
              <TouchableOpacity
                style={[styles.btn, styles.cancelBtn]}
                onPress={() => router.back()}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>

              {/* LOGOUT */}
              <TouchableOpacity
                style={[styles.btn, styles.logoutBtn]}
                onPress={confirmLogout}
              >
                <Text style={styles.logoutText}>Logout</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {loading && (
        <>
          <ActivityIndicator size="large" color="#003B3B" />
          <Text style={styles.loadingText}>
            Logging out...
          </Text>
        </>
      )}
    </View>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F6F4EF",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    padding: 20,
  },

  modalBox: {
    backgroundColor: "white",
    borderRadius: 18,
    padding: 22,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },

  question: {
    fontSize: 17,
    fontWeight: "700",
    textAlign: "center",
    color: "#003B3B",
    marginBottom: 22,
  },

  row: {
    flexDirection: "row",
    gap: 12,
  },

  btn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },

  cancelBtn: {
    backgroundColor: "#ECECEC",
  },

  cancelText: {
    fontWeight: "700",
    color: "#555",
  },

  logoutBtn: {
    backgroundColor: "#003B3B",
  },

  logoutText: {
    color: "white",
    fontWeight: "800",
  },

  loadingText: {
    marginTop: 10,
    fontSize: 13,
    opacity: 0.7,
    color: "#003B3B",
  },
});
