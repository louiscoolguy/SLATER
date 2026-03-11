import { Colors } from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.bottomTabBar.iconSelected,
        tabBarInactiveTintColor: Colors.bottomTabBar.iconUnselected,
        headerShown: false,
        tabBarStyle: {
          position: "absolute",
          backgroundColor: Colors.bottomTabBar.backgroundColor,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Ionicons size={28} name="home" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
