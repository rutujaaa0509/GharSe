import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { useCartStore } from "../../store/cartStore";
import BackButton from "../../../components/BackButton";

type PaymentMethod = "UPI" | "COD";

export default function PaymentScreen() {
  const router = useRouter();
  const cart = useCartStore((s) => s.cart);

  const [method, setMethod] = useState<PaymentMethod>("UPI");
  const [upiId, setUpiId] = useState("");

  const itemTotal = cart.reduce(
    (sum, i) => sum + i.price * i.qty,
    0
  );

  const total = itemTotal;

  const handlePay = () => {
    if (method === "UPI") {
      if (!upiId || !upiId.includes("@")) {
        Alert.alert(
          "Invalid UPI ID",
          "Please enter a valid UPI ID"
        );
        return;
      }
    }

    router.push("/student/payment/processing");
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <BackButton />
      <Text style={styles.title}>Payment</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Bill Details</Text>
        <Row label="Item Total" value={`₹${itemTotal}`} />
        <Row label="Delivery Fee" value="₹0" />
        <Row label="To Pay" value={`₹${total}`} bold />
      </View>

      <Text style={styles.section}>
        Choose Payment Method
      </Text>

      {/* UPI */}
      <TouchableOpacity
        style={[
          styles.methodCard,
          method === "UPI" && styles.active,
        ]}
        onPress={() => setMethod("UPI")}
      >
        <Text style={styles.methodTitle}>UPI</Text>
        <Text style={styles.methodSub}>
          Pay using any UPI app
        </Text>

        {method === "UPI" && (
          <>
            <View style={styles.upiIcons}>
              <Image source={require("../../../assets/images/gpay.png")} style={styles.upiIcon} />
              <Image source={require("../../../assets/images/phonepe.png")} style={styles.upiIcon} />
              <Image source={require("../../../assets/images/paytm.png")} style={styles.upiIcon} />
              <Image source={require("../../../assets/images/bhim.png")} style={styles.upiIcon} />
            </View>

            <TextInput
              placeholder="example@upi"
              value={upiId}
              onChangeText={setUpiId}
              style={styles.upiInput}
              autoCapitalize="none"
            />
          </>
        )}
      </TouchableOpacity>

      {/* COD */}
      <TouchableOpacity
        style={[
          styles.methodCard,
          method === "COD" && styles.active,
        ]}
        onPress={() => setMethod("COD")}
      >
        <Text style={styles.methodTitle}>
          Cash on Delivery
        </Text>
        <Text style={styles.methodSub}>
          Pay when food arrives
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.payBtn}
        onPress={handlePay}
      >
        <Text style={styles.payText}>
          {method === "UPI"
            ? `Pay ₹${total}`
            : "Place Order"}
        </Text>
      </TouchableOpacity>

      <Text style={styles.note}>
        Fresh food arrives at doorstep..!
      </Text>
    </ScrollView>
  );
}

function Row({ label, value, bold }: any) {
  return (
    <View style={styles.row}>
      <Text style={bold && styles.bold}>{label}</Text>
      <Text style={bold && styles.bold}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4EFE6", padding: 20 },
  title: { fontSize: 26, fontWeight: "800", marginBottom: 20 },
  card: { backgroundColor: "white", borderRadius: 16, padding: 16, marginBottom: 20 },
  cardTitle: { fontWeight: "800", marginBottom: 10 },
  row: { flexDirection: "row", justifyContent: "space-between", marginVertical: 6 },
  bold: { fontWeight: "800" },
  section: { fontSize: 16, fontWeight: "700", marginBottom: 10 },
  methodCard: { backgroundColor: "white", borderRadius: 14, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: "#ddd" },
  active: { borderColor: "#007A7A", borderWidth: 2 },
  methodTitle: { fontSize: 16, fontWeight: "700" },
  methodSub: { marginTop: 4, fontSize: 13, color: "#555" },
  upiIcons: { flexDirection: "row", marginTop: 12 },
  upiIcon: { width: 60, height: 40, resizeMode: "contain" },
  upiInput: { marginTop: 12, borderWidth: 1, borderRadius: 10, padding: 12 },
  payBtn: { backgroundColor: "#007A7A", padding: 18, borderRadius: 16, marginTop: 20 },
  payText: { color: "white", textAlign: "center", fontWeight: "800" },
  note: { textAlign: "center", marginTop: 14, fontSize: 12, opacity: 0.6 },
});
