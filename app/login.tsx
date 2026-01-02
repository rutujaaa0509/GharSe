// gharse-app/app/login.tsx
import React, {useState} from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import BackButton from "../components/BackButton";
import { loginUser } from "./api/auth";

const BASE_URL = "http://127.0.0.1:8000"; // Use IPv4 when testing on real device

export default function LoginScreen(){
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if(!username || !password) { Alert.alert("Fill fields"); return; }
    try {
      await loginUser(username, password); // will throw on failure
      router.replace("/(tabs)"); // go to main app tabs after login
    } catch (err:any) {
      Alert.alert("Login failed", err?.message || "Invalid credentials");
    }
  };

  return (
    <View style={styles.container}>
      <BackButton />
      <Text style={styles.title}>Login</Text>
      <TextInput style={styles.input} placeholder="Username" value={username} onChangeText={setUsername}/>
      <TextInput style={styles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword}/>
      <TouchableOpacity style={styles.btn} onPress={handleLogin}><Text style={{color:'#fff'}}>Login</Text></TouchableOpacity>
      <TouchableOpacity onPress={() => router.push("/register")}><Text style={{color:'#1E88E5', marginTop:12}}>New user? Register</Text></TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container:{flex:1,padding:20,backgroundColor:'#FFF8E1'},
  title:{fontSize:22,fontWeight:'700',color:'#E65100',marginTop:12},
  input:{width:'100%',padding:12,borderWidth:1,borderColor:'#ddd',borderRadius:8,marginTop:12},
  btn:{backgroundColor:'#FB8C00',padding:14,borderRadius:8,alignItems:'center',marginTop:16}
});
