// ✅ gharse-app/api/auth.ts
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

// 🟠 Use your computer’s IPv4 address here if testing on a physical phone
// Example: http://192.168.1.5:8000
const BASE_URL = "http://127.0.0.1:8000";

// Create an axios instance
const API = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

/* ---------------------------------------------------
 ✅ LOGIN USER → Django endpoint: /auth/token/login/
---------------------------------------------------- */
export async function loginUser(username: string, password: string) {
  try {
    // first: login and get token
    const response = await API.post("/auth/token/login/", { username, password });
    const token = response.data?.auth_token;

    // then: get the logged-in user's details
    const userResp = await API.get("/auth/users/me/", {
      headers: { Authorization: `Token ${token}` },
    });

    return { token, user: userResp.data }; // ✅ return both
  } catch (error: any) {
    console.error("Login failed:", error.response?.data || error.message);
    throw error;
  }
}

/* ---------------------------------------------------
 ✅ REGISTER USER → Django endpoint: /auth/users/
---------------------------------------------------- */
export async function registerUser(username: string, password: string) {
  try {
    const response = await API.post("/auth/users/", { username, password });
    console.log("✅ User registered successfully:", response.data);
    return response.data;
  } catch (error: any) {
    console.error("❌ Registration failed:", error.response?.data || error.message);
    throw error;
  }
}

/* ---------------------------------------------------
 ✅ SAVE TOKEN LOCALLY (for future use)
---------------------------------------------------- */
export async function saveAuthToken(token: string) {
  try {
    await AsyncStorage.setItem("authToken", token);
  } catch (error) {
    console.error("⚠️ Failed to save token:", error);
  }
}

/* ---------------------------------------------------
 ✅ GET TOKEN (used in other requests)
---------------------------------------------------- */
export async function getAuthToken() {
  try {
    return await AsyncStorage.getItem("authToken");
  } catch (error) {
    console.error("⚠️ Failed to get token:", error);
    return null;
  }
}

/* ---------------------------------------------------
 ✅ FETCH LOGGED-IN USER PROFILE
---------------------------------------------------- */
export async function getUserProfile() {
  try {
    const token = await getAuthToken();
    if (!token) throw new Error("No token found");

    const response = await API.get("/auth/users/me/", {
      headers: { Authorization: `Token ${token}` },
    });

    return response.data;
  } catch (error: any) {
    console.error("⚠️ Profile fetch failed:", error.response?.data || error.message);
    throw error;
  }
}

/* ---------------------------------------------------
 ✅ LOGOUT USER
---------------------------------------------------- */
export async function logoutUser() {
  try {
    const token = await getAuthToken();
    if (token) {
      await API.post(
        "/auth/token/logout/",
        {},
        { headers: { Authorization: `Token ${token}` } }
      );
    }
  } catch (error: any) {
    console.error("⚠️ Logout failed:", error.response?.data || error.message);
  } finally {
    await AsyncStorage.removeItem("authToken");
    console.log("✅ User logged out, token removed.");
  }
}
