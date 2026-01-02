import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { useCartStore } from "../store/cartStore";
import BackButton from "../../components/BackButton";

const COUPON_CODE = "GHARSE20";
const DISCOUNT_PERCENT = 20;

export default function CheckoutScreen() {
  const router = useRouter();
  const cart = useCartStore((s) => s.cart);

  // -------------------- FORM STATE --------------------
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [house, setHouse] = useState("");
  const [area, setArea] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");

  // -------------------- COUPON STATE --------------------
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  // -------------------- TOTAL --------------------
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const discountAmount = couponApplied
    ? Math.round((subtotal * DISCOUNT_PERCENT) / 100)
    : 0;

  const finalTotal = subtotal - discountAmount;

  // -------------------- APPLY COUPON --------------------
  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === COUPON_CODE) {
      setCouponApplied(true);
      Alert.alert(
        "Coupon Applied",
        "20% discount applied successfully"
      );
    } else {
      Alert.alert(
        "Invalid Coupon",
        "Please enter a valid coupon code"
      );
    }
  };

  // -------------------- GO TO PAYMENT --------------------
  const proceedToPayment = () => {
    if (!name || !phone || !house || !area || !city || !pincode) {
      Alert.alert(
        "Missing details",
        "Please fill all address fields"
      );
      return;
    }

    if (cart.length === 0) {
      Alert.alert(
        "Cart Empty",
        "Please add items before checkout"
      );
      return;
    }

    router.push({
      pathname: "/student/payment",
      params: {
        total: finalTotal.toString(),
        name,
        phone,
        address: `${house}, ${area}, ${city} - ${pincode}`,
      },
    });
  };

  // -------------------- UI --------------------
  return (
    <ScrollView style={styles.container}>
      <BackButton />
      <Text style={styles.title}>Checkout</Text>

      {/* CUSTOMER DETAILS */}
      <Text style={styles.section}>Customer Details</Text>
      <TextInput
        placeholder="Full Name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />
      <TextInput
        placeholder="Phone Number"
        keyboardType="phone-pad"
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
      />

      {/* ADDRESS */}
      <Text style={styles.section}>Delivery Address</Text>
      <TextInput
        placeholder="House / Flat / Room No"
        style={styles.input}
        value={house}
        onChangeText={setHouse}
      />
      <TextInput
        placeholder="Area / Locality"
        style={styles.input}
        value={area}
        onChangeText={setArea}
      />
      <TextInput
        placeholder="City"
        style={styles.input}
        value={city}
        onChangeText={setCity}
      />
      <TextInput
        placeholder="Pincode"
        keyboardType="numeric"
        style={styles.input}
        value={pincode}
        onChangeText={setPincode}
      />

      {/* COUPON */}
      <Text style={styles.section}>Apply Coupon</Text>
      <View style={styles.couponRow}>
        <TextInput
          placeholder="Enter coupon code"
          style={[styles.input, { flex: 1 }]}
          value={coupon}
          onChangeText={setCoupon}
          editable={!couponApplied}
        />
        <TouchableOpacity
          style={[
            styles.applyBtn,
            couponApplied && { backgroundColor: "#999" },
          ]}
          onPress={applyCoupon}
          disabled={couponApplied}
        >
          <Text style={styles.applyText}>
            {couponApplied ? "Applied" : "Apply"}
          </Text>
        </TouchableOpacity>
      </View>

      {/* ORDER SUMMARY */}
      <Text style={styles.section}>Order Summary</Text>
      {cart.map((item) => (
        <View key={item.id} style={styles.row}>
          <Text style={styles.itemName}>
            {item.name} × {item.qty}
          </Text>
          <Text style={styles.itemPrice}>
            ₹{item.price * item.qty}
          </Text>
        </View>
      ))}

      <View style={styles.row}>
        <Text>Subtotal</Text>
        <Text>₹{subtotal}</Text>
      </View>

      {couponApplied && (
        <View style={styles.row}>
          <Text style={{ color: "#007A7A" }}>
            Discount (20%)
          </Text>
          <Text style={{ color: "#007A7A" }}>
            − ₹{discountAmount}
          </Text>
        </View>
      )}

      <View style={styles.totalRow}>
        <Text style={styles.totalText}>Total Payable</Text>
        <Text style={styles.totalText}>
          ₹{finalTotal}
        </Text>
      </View>

      {/* CTA */}
      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push({
            pathname: "/student/payment",
            params: {
              total: finalTotal.toString(),
              name,
              phone,
              address: `${house}, ${area}, ${city} - ${pincode}`,
            },
          })
        }
      >
        <Text style={styles.buttonText}>
          Proceed to Payment
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

// -------------------- STYLES --------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E9DEC4",
    padding: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 20,
    color: "#003B3B",
  },
  section: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 20,
    marginBottom: 10,
    color: "#003B3B",
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  couponRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  applyBtn: {
    backgroundColor: "#007A7A",
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  applyText: {
    color: "white",
    fontWeight: "800",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },
  itemName: {
    fontWeight: "600",
    color: "#003B3B",
  },
  itemPrice: {
    fontWeight: "700",
    color: "#651422",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
    paddingTop: 10,
    borderTopWidth: 1,
    borderColor: "#ccc",
  },
  totalText: {
    fontSize: 18,
    fontWeight: "800",
  },
  button: {
    backgroundColor: "#007A7A",
    padding: 16,
    borderRadius: 12,
    marginTop: 30,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "800",
  },
});
