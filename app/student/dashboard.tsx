import React, {useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import MenuDropdown from "../components/MenuDropdown";
import { useCartStore } from "../store/cartStore";
import { RESTAURANTS } from "../data/restaurants";

/* ======================================================
   LOCAL RESTAURANT IMAGES (FINAL – NO URLS)
   Folder: assets/images/newimages/
====================================================== */

const RESTAURANT_IMAGES: Record<string, any> = {
  homebite: require("../../assets/images/newimages/homebite_pic.webp"),
  foodmumma: require("../../assets/images/newimages/foodmumma_pic.jpg"),
  mykitchen: require("../../assets/images/newimages/mykitchen_pic.jpg"),
  annapurna: require("../../assets/images/newimages/annapurna_pic.png"),
  prernamess: require("../../assets/images/newimages/prernamess_pic2.jpg"),

};

/* ====================================================== */

const FILTERS = ["All", "Best Rated", "Fast Delivery", "Budget"];

export default function Dashboard() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);

  // CART
  const cart = useCartStore((state) => state.cart);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  /* ---------------- FILTER LOGIC ---------------- */

  const filteredRestaurants = RESTAURANTS.filter((item) => {
    const nameMatch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    if (activeFilter === "Best Rated")
      return nameMatch && item.rating >= 4.6;

    if (activeFilter === "Fast Delivery")
      return nameMatch && item.time.includes("20");

    if (activeFilter === "Budget")
      return nameMatch && item.priceDay <= 100;

    return nameMatch;
  });

  return (
    <View style={styles.screen}>
      {/* ================= HEADER ================= */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>GharSe : A Bite Of Belonging </Text>

        <View style={{ flexDirection: "row", alignItems: "center" }}>
          {/* CART */}
          <TouchableOpacity
            style={{ position: "relative", marginRight: 18 }}
            onPress={() => router.push("/student/cart")}
          >
            <Ionicons name="cart-outline" size={28} color="white" />
            {cartCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{cartCount}</Text>
              </View>
            )}
          </TouchableOpacity>

          {/* MENU */}
          <TouchableOpacity
            onPress={() => setMenuOpen(!menuOpen)}
            style={styles.menuBtn}
          >
            <View style={styles.line} />
            <View style={styles.line} />
            <View style={styles.line} />
          </TouchableOpacity>
        </View>
      </View>

      <MenuDropdown visible={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* ================= BODY ================= */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* SEARCH */}
        <View style={styles.searchBox}>
          <TextInput
            placeholder="Search for restaurant…"
            placeholderTextColor="#5E6D6D"
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* ================= OFFERS (FINAL) ================= */}
        <View style={styles.offerSection}>
          <Text style={styles.sectionTitle}>Today’s Offers</Text>

          
          <View style={styles.offerContainer}>
            <Image
              source={require("../../assets/images/newimages/offers.png")}
              style={styles.offerImage}
            />
          </View>

        </View>

        {/* ================= FILTERS ================= */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterRow}
        >
          {FILTERS.map((f) => (
            <TouchableOpacity
              key={f}
              style={[
                styles.filterPill,
                activeFilter === f && styles.activePill,
              ]}
              onPress={() => setActiveFilter(f)}
            >
              <Text
                style={[
                  styles.filterText,
                  activeFilter === f && styles.activePillText,
                ]}
              >
                {f}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ================= RESTAURANTS ================= */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Near You</Text>

          {filteredRestaurants.map((r) => (
            <TouchableOpacity
              key={r.id}
              style={styles.restCard}
              onPress={() =>
                router.push(`/student/restaurant/${r.id}`)
              }
            >
              <Image
                source={RESTAURANT_IMAGES[r.id]}
                style={styles.restImg}
              />

              <View style={styles.restInfo}>
                <Text style={styles.restName}>{r.name}</Text>
                <Text style={styles.restDesc}>{r.cuisine}</Text>

                <View style={styles.metaRow}>
                  <View style={styles.ratingPill}>
                    <Text style={styles.ratingText}>
                      {r.rating} ★
                    </Text>
                  </View>

                  <Text style={styles.time}>{r.time}</Text>
                  <Text style={styles.price}>
                    ₹{r.priceDay}/day
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

/* ======================================================
   STYLES
====================================================== */

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#E9DEC4" },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    alignItems: "center",
    backgroundColor: "#003B3B",
  },

  headerTitle: {
    color: "white",
    fontSize: 24,
    fontWeight: "800",
    fontFamily: "Poppins",
  },

  badge: {
    position: "absolute",
    top: -6,
    right: -6,
    backgroundColor: "#FF4B3E",
    paddingHorizontal: 6,
    borderRadius: 10,
  },

  badgeText: {
    color: "white",
    fontSize: 12,
    fontWeight: "700",
  },

  menuBtn: { width: 28, height: 22, justifyContent: "space-between" },
  line: { height: 2, backgroundColor: "white", borderRadius: 4 },

  searchBox: { paddingHorizontal: 20, marginTop: 16 },
  searchInput: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#C8D3D3",
  },

  offerSection: { paddingHorizontal: 20, marginTop: 24 },
  offerContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
  },

  offerImage: {
    width: "100%",
    height: 350,
    borderRadius: 18,
    resizeMode: "cover",
  },


  offerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#003B3B",
  },

  offerSub: {
    fontSize: 14,
    marginTop: 6,
    opacity: 0.7,
  },

  filterRow: {
    paddingHorizontal: 20,
    marginTop: 18,
  },

  filterPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#C8D3D3",
    marginRight: 10,
  },

  activePill: { backgroundColor: "#007A7A" },
  filterText: { color: "#003B3B", fontWeight: "600" },
  activePillText: { color: "white" },

  section: { paddingHorizontal: 20, marginTop: 26 },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#003B3B",
    marginBottom: 12,
  },

  restCard: {
    backgroundColor: "white",
    borderRadius: 14,
    marginBottom: 16,
    flexDirection: "row",
    padding: 10,
  },

  restImg: { width: 9, height: 90, borderRadius: 12 },
  restInfo: { flex: 1, marginLeft: 12 },

  restName: {
    fontSize: 17,
    fontWeight: "800",
    color: "#003B3B",
  },

  restDesc: { fontSize: 13, color: "#555", marginTop: 3 },

  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    justifyContent: "space-between",
  },

  ratingPill: {
    backgroundColor: "#007A7A",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 6,
  },

  ratingText: { color: "white", fontSize: 12, fontWeight: "700" },

  time: { fontSize: 13, color: "#5E6D6D" },
  price: { fontSize: 13, fontWeight: "700", color: "#651422" },
});
