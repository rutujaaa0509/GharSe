// 📍 app/chef/_layout.tsx
// Chef App Layout
// - Bottom tab navigation for chef
// - Core screens visible, others hidden
// - Demo-safe, clean structure

import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function ChefLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#003B3B",   // ✅ Teal (brand)
        tabBarInactiveTintColor: "#8A9A9A",
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
          backgroundColor: "#FFFFFF",
          borderTopColor: "#E0E0E0",
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },
      }}
    >
      {/* DASHBOARD */}
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" size={24} color={color} />
          ),
        }}
      />

      {/* MENU */}
      <Tabs.Screen
        name="menu/index"
        options={{
          title: "Menu",
          tabBarIcon: ({ color }) => (
            <Ionicons name="restaurant-outline" size={23} color={color} />
          ),
        }}
      />

      {/* ORDERS */}
      <Tabs.Screen
        name="orders"
        options={{
          title: "Orders",
          tabBarIcon: ({ color }) => (
            <Ionicons name="receipt-outline" size={23} color={color} />
          ),
        }}
      />

      {/* ADD DISH */}
      <Tabs.Screen
        name="menu/add"
        options={{
          title: "Add Dish",
          tabBarIcon: ({ color }) => (
            <Ionicons name="add-circle-outline" size={26} color={color} />
          ),
        }}
      />

      {/* LOGOUT */}
      <Tabs.Screen
        name="logout"
        options={{
          title: "Logout",
          tabBarIcon: ({ color }) => (
            <Ionicons name="log-out-outline" size={23} color={color} />
          ),
        }}
      />

      {/* ---------------- HIDDEN ROUTES ---------------- */}
      {/* These routes are navigated programmatically */}
      <Tabs.Screen name="menu/edit/[id]" options={{ href: null }} />
      <Tabs.Screen name="order/[id]" options={{ href: null }} />
      <Tabs.Screen name="order/index" options={{ href: null }} />
      <Tabs.Screen name="restaurant" options={{ href: null }} />
      <Tabs.Screen name="login" options={{ href: null }} />
    </Tabs>
  );
}
