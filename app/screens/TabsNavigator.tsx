import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "./HomeScreen";
import Dashboard from "./Dashboard";
import ProfileScreen from "./ProfileScreen";

const Tab = createBottomTabNavigator();

export default function TabsNavigator() {
  return (
    // Use NavigationContainer normally without 'independent' prop if it causes error
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
      let iconName = "home";

      if (route.name === "Home") {
        iconName = "home";
    } else if (route.name === "Dashboard") {
      iconName = "bar-chart";
    } else if (route.name === "Profile") {
      iconName = "person";
    }

    return <Ionicons name={iconName as any} size={size} color={color} />;
},

          tabBarActiveTintColor: "tomato",
          tabBarInactiveTintColor: "gray",
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Dashboard" component={Dashboard} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
