import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Platform, View } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#ffffff",
          borderTopWidth: 0,
          elevation: 10, // Android shadow
          shadowColor: "#4338ca", // Indigo-700 shadow
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
          height: Platform.OS === "ios" ? 85 : 65,
          borderRadius: 20,
          position: "absolute",
          bottom: 20,
          left: 20,
          right: 20,
          paddingBottom: Platform.OS === "ios" ? 20 : 10,
          paddingTop: 10,
        },
        tabBarShowLabel: false,
        tabBarActiveTintColor: "#4f46e5", // Indigo-600
        tabBarInactiveTintColor: "#9ca3af", // Gray-400
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <View className={`items-center justify-center ${focused ? "bg-indigo-50 w-12 h-12 rounded-full" : ""}`}>
                <Ionicons 
                    name={focused ? "home" : "home-outline"} 
                    size={24} 
                    color={color} 
                />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: "Favorites",
          tabBarIcon: ({ color, focused }) => (
            <View className={`items-center justify-center ${focused ? "bg-indigo-50 w-12 h-12 rounded-full" : ""}`}>
                <Ionicons 
                    name={focused ? "heart" : "heart-outline"} 
                    size={24} 
                    color={color} 
                />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, focused }) => (
             <View className={`items-center justify-center ${focused ? "bg-indigo-50 w-12 h-12 rounded-full" : ""}`}>
                <Ionicons 
                    name={focused ? "person" : "person-outline"} 
                    size={24} 
                    color={color} 
                />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
