import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
} from "react-native";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("../assets/images/home-bg.jpg")}
      style={styles.bg}
      resizeMode="cover"
    >
      {/* dim layer */}
      <View style={styles.overlay} />

      {/* MAIN CONTENT */}
      <View style={styles.centerContent}>
        
        {/* BRAND TITLE AT TOP */}
        <Text style={styles.brand}>GharSe</Text>
        <Text style={styles.tagline}>Home-cooked meals, delivered fresh.</Text>

        {/* BUTTON ROW */}
        <View style={styles.btnRow}>
          <TouchableOpacity
            style={[styles.button, styles.studentBtn]}
            onPress={() => router.push("/student-login")}
          >
            <Text style={styles.buttonText}>User</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.chefBtn]}
            onPress={() => router.push("/chef-login")}
          >
            <Text style={styles.buttonText}>Chef</Text>
          </TouchableOpacity>
        </View>

      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    width: "100%",
    height: "100%",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
  },

  centerContent: {
    flex: 1,
    justifyContent: "center",   // 🌟 content in middle
    alignItems: "center",
    paddingHorizontal: 20,
  },

  brand: {
    fontSize: 100,
    fontWeight: "800",
    color: "white",
    letterSpacing: 3,            // 🌟 modern look
    marginBottom: 6,
  },

  tagline: {
    fontSize: 25,
    color: "white",
    opacity: 1.0,
    marginBottom: 40,
    letterSpacing: 1,
  },

  btnRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 14,
  },

  button: {
    paddingVertical: 30,
    paddingHorizontal: 200,
    borderRadius: 20,
    minWidth: 200,                // 🌟 small elegant button
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 40,
    elevation: 4,
  },

  studentBtn: {
    backgroundColor: "#007A7A",
  },

  chefBtn: {
    backgroundColor: "#651422",
  },

  buttonText: {
    color: "white",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});
