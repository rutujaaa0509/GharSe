import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Platform,
  Linking,
} from "react-native";
import { useRouter } from "expo-router";
import BackButton from "../../components/BackButton";

/* ---------------- UPI APPS ---------------- */

const UPI_APPS = [
  {
    name: "Google Pay",
    icon: require("../../../assets/images/gpay.png"),
  },
  {
    name: "PhonePe",
    icon: require("../../../assets/images/phonepe.png"),
  },
  {
    name: "Paytm",
    icon: require("../../../assets/images/paytm.png"),
  },
  {
    name: "BHIM",
    icon: require("../../../assets/images/bhim.png"),
  },
];

export default function UpiPayment() {
  const router = useRouter();

  const handlePay = async () => {
    const upiUrl =
      "upi://pay?pa=merchant@upi&pn=GharSe%20Mess&am=1&cu=INR";

    if (Platform.OS === "android") {
      try {
        const supported = await Linking.canOpenURL(upiUrl);
        if (supported) {
          await Linking.openURL(upiUrl);
        }
      } catch (e) {
        // fallback
      }
    }

    // Demo / fallback flow
    router.push("/student/payment/processing");
  };

  return (
    <View style={styles.container}>
      <BackButton />

      <Text style={styles.title}>Pay Using UPI</Text>
      <Text style={styles.subtitle}>
        Choose your preferred UPI app
      </Text>

      <View style={styles.card}>
        {UPI_APPS.map((app) => (
          <TouchableOpacity
            key={app.name}
            style={styles.upiRow}
            onPress={handlePay}
          >
            <Image source={app.icon} style={styles.icon} />
            <Text style={styles.upiText}>{app.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.note}>
        You’ll be redirected to your UPI app to complete payment.
      </Text>
    </View>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F4EF",
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#003B3B",
    marginTop: 10,
  },

  subtitle: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 20,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 18,
    paddingVertical: 10,
    elevation: 3,
  },

  upiRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#E6E6E6",
  },

  icon: {
    width: 36,
    height: 36,
    resizeMode: "contain",
    marginRight: 16,
  },

  upiText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
  },

  note: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 16,
    textAlign: "center",
  },
});
