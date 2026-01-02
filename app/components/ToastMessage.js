import { useEffect } from "react";
import { Animated, Text, StyleSheet } from "react-native";

export default function ToastMessage({ visible, message, onHide }) {
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    if (visible) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start(() => {
        setTimeout(() => {
          Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
          }).start(onHide);
        }, 1500);
      });
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <Animated.View style={[styles.toast, { opacity: fadeAnim }]}>
      <Text style={styles.toastText}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: "absolute",
    bottom: 40,
    left: "10%",
    right: "10%",
    backgroundColor: "#333",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    zIndex: 999,
  },
  toastText: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },
});
