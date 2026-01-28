import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  StatusBar,
} from "react-native";
import { useEffect, useState } from "react";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import api from "../../utils/api";
import "@/global.css";

export default function Home() {
  const [recipes, setRecipes] = useState<any[]>([]);

  useEffect(() => {
    const mockRecipes = [
      {
        _id: "1",
        name: "Spaghetti Carbonara",
        cuisine: "Italian",
        rating: 4.8,
        time: "30 min",
        image:
          "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800",
      },
      {
        _id: "2",
        name: "Chicken Tikka Masala",
        cuisine: "Indian",
        rating: 4.9,
        time: "45 min",
        image:
          "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800",
      },
      {
        _id: "3",
        name: "Sushi Platter",
        cuisine: "Japanese",
        rating: 4.7,
        time: "60 min",
        image:
          "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800",
      },
    ];
    setRecipes(mockRecipes);

    api.get("/recipes").then((res) => {
      if (res.data?.data?.recipes) {
        setRecipes(res.data.data.recipes);
      }
    });
  }, []);

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() => router.push(`/recipe/${item._id}`)}
      className="bg-white rounded-3xl mb-6 shadow-md shadow-black/10 overflow-hidden"
    >
      {/* Image */}
      <View className="relative h-48">
        <Image
          source={{ uri: item.image }}
          className="w-full h-full"
          resizeMode="cover"
        />

        {/* Rating */}
        <View className="absolute top-4 left-4 flex-row items-center bg-white px-3 py-1 rounded-full shadow">
          <Ionicons name="star" size={14} color="#FACC15" />
          <Text className="ml-1 text-xs font-bold text-neutral-900">
            {item.rating}
          </Text>
        </View>

        {/* Heart */}
        <TouchableOpacity className="absolute top-4 right-4 bg-white p-2 rounded-full shadow">
          <Ionicons name="heart-outline" size={18} color="#FF7A00" />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View className="p-4">
        <Text
          numberOfLines={1}
          className="text-lg font-extrabold text-neutral-900"
        >
          {item.name}
        </Text>

        <View className="flex-row items-center mt-2">
          <Ionicons name="time-outline" size={14} color="#6B7280" />
          <Text className="ml-1 text-sm text-neutral-600">
            {item.time}
          </Text>
        </View>

        <View className="flex-row justify-between items-center mt-4">
          <View className="bg-orange-100 px-4 py-1.5 rounded-full">
            <Text className="text-orange-600 text-xs font-semibold uppercase">
              {item.cuisine}
            </Text>
          </View>

          <TouchableOpacity className="bg-orange-500 px-5 py-2 rounded-full">
            <Text className="text-white font-semibold">Add</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-neutral-100 px-5 pt-12">
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View className="flex-row justify-between items-center mb-7">
        <View>
          <Text className="text-neutral-500 text-sm">
            Good Morning 👋
          </Text>
          <Text className="text-neutral-900 text-3xl font-extrabold">
            Find Your Food
          </Text>
        </View>

        <TouchableOpacity className="bg-white p-3 rounded-full shadow">
          <Ionicons
            name="notifications-outline"
            size={22}
            color="#111827"
          />
        </TouchableOpacity>
      </View>

      {/* List */}
      <FlatList
        data={recipes}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
        ListEmptyComponent={
          <View className="items-center justify-center py-20">
            <Text className="text-neutral-500">No recipes found</Text>
          </View>
        }
      />
    </View>
  );
}
