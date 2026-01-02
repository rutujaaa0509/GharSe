// 📂 app/student/_layout.tsx

import { Tabs, useRouter } from "expo-router";
import { Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function StudentLayout() {
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            await AsyncStorage.clear();
            router.replace("/login");
          },
        },
      ]
    );
  };

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#007A7A",
        tabBarStyle: {
          height: 58,
          paddingBottom: 6,
          backgroundColor: "#E9DEC4",
        },
      }}
    >

      {/* HOME */}
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" size={26} color={color} />
          ),
        }}
      />

      {/* SUBSCRIPTIONS */}
      <Tabs.Screen
        name="subscriptions"
        options={{
          title: "Plans",
          tabBarIcon: ({ color }) => (
            <Ionicons name="pricetag" size={26} color={color} />
          ),
        }}
      />

      {/* PROFILE */}
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <Ionicons name="person-circle" size={28} color={color} />
          ),
        }}
      />

      {/* LOGOUT */}
      <Tabs.Screen
        name="logout"
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            handleLogout();
          },
        }}
        options={{
          title: "Logout",
          tabBarIcon: ({ color }) => (
            <Ionicons name="log-out" size={26} color={color} />
          ),
        }}
      />

      {/* ⭐ NO HIDDEN ROUTES ANYMORE — ALL UNHIDDEN ⭐ */}

      <Tabs.Screen
        name="payment/upi"
        options={{
          title: "UPI",
          tabBarButton: () => null, // hidden from tab bar but NOT disabled
        }}
      />

      <Tabs.Screen
        name="payment/processing"
        options={{
          title: "Processing",
          tabBarButton: () => null,
        }}
      />

      <Tabs.Screen
        name="payment/success"
        options={{
          title: "Success",
          tabBarButton: () => null,
        }}
      />

      <Tabs.Screen
        name="restaurant/[id]"
        options={{
          title: "Restaurant",
          tabBarButton: () => null,
        }}
      />

    </Tabs>
  );
}
