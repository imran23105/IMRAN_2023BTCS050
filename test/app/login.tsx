import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import api from "@/utils/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Feather } from "@expo/vector-icons";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    // 🔥 HARD GUARD (prevents multi-click)
    if (loading) return;

    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    try {
      setLoading(true);
      console.log("LOGIN CLICKED");

      const res = await api.post(
        "/auth/login",
        { email, password },
        {
          headers: {
            Authorization: "", // 🔥 force remove token
          },
        }
      );

      console.log("LOGIN SUCCESS 👉", res.data);

      // 🔐 Save auth
      await AsyncStorage.setItem("token", res.data.token);
      await AsyncStorage.setItem("user", JSON.stringify(res.data.user));

      router.replace("/(tabs)");
    } catch (error: any) {
      console.log("LOGIN ERROR 👉", error?.response?.status);

      Alert.alert(
        "Login Failed",
        error?.response?.data?.message ||
          "Too many attempts. Please wait and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
          className="px-8"
        >
          {/* Header */}
          <View className="items-center mb-10">
            <View className="h-20 w-20 bg-indigo-600 rounded-2xl items-center justify-center mb-4">
              <Feather name="log-in" size={32} color="white" />
            </View>
            <Text className="text-3xl font-bold text-gray-900">
              Welcome Back
            </Text>
            <Text className="text-gray-500 mt-2">
              Sign in to continue exploring
            </Text>
          </View>

          {/* Form */}
          <View className="gap-y-5">
            <View>
              <Text className="text-gray-700 mb-2 ml-1">
                Email Address
              </Text>
              <View className="flex-row items-center bg-white border rounded-xl px-4 h-14">
                <Feather name="mail" size={20} color="#9CA3AF" />
                <TextInput
                  placeholder="name@example.com"
                  autoCapitalize="none"
                  keyboardType="email-address"
                  className="flex-1 ml-3"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>
            </View>

            <View>
              <Text className="text-gray-700 mb-2 ml-1">
                Password
              </Text>
              <View className="flex-row items-center bg-white border rounded-xl px-4 h-14">
                <Feather name="lock" size={20} color="#9CA3AF" />
                <TextInput
                  placeholder="Enter your password"
                  secureTextEntry={!showPassword}
                  className="flex-1 ml-3"
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <Feather
                    name={showPassword ? "eye" : "eye-off"}
                    size={20}
                    color="#4B5563"
                  />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              onPress={handleLogin}
              disabled={loading}
              className={`bg-indigo-600 h-14 rounded-xl items-center justify-center ${
                loading ? "opacity-60" : ""
              }`}
            >
              <Text className="text-white text-lg font-semibold">
                {loading ? "Logging in..." : "Sign In"}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
