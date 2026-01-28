import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { Alert, Platform } from "react-native";

// Use 10.0.2.2 for Android Emulator, localhost for iOS Simulator/Web
const getBaseUrl = () => {
  if (Platform.OS === 'android') {
    return "http://10.0.2.2:5001/api";
  }
  return "http://localhost:5001/api";
}

const api = axios.create({
  baseURL: getBaseUrl(),
});

api.interceptors.request.use(async (config) => {
  try {
    const token = await AsyncStorage.getItem("token");
    if (token) {
      console.log(`[API] 🟢 Adding token to header for ${config.url}`);
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      console.log(`[API] 🟡 No token found in storage for ${config.url}`);
    }
  } catch (error) {
    console.error("[API] 🔴 Error retrieving token:", error);
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      console.log(`[API] 🔴 401 Unauthorized at ${error.config.url}. Session expired or invalid token.`);

      // Prevent multiple alerts if multiple requests fail simultaneously
      // For now, we'll just log and redirect. 
      // In a real app, you might want a debounce or global state lock here.

      // Clear data
      await AsyncStorage.removeItem("token");
      await AsyncStorage.removeItem("user");

      Alert.alert(
        "Session Expired",
        "Your session has expired. Please login again.",
        [
          { text: "OK", onPress: () => router.replace("/login") }
        ]
      );
    } else {
      console.log(`[API] 🔴 Request failed: ${error.message} (Status: ${error.response?.status})`);
    }
    return Promise.reject(error);
  }
);

export default api;
