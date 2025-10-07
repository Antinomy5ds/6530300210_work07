import React, { useState } from "react";
import {
  View,
  ImageBackground,
  Image,
  Text,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import KUTextField from "../components/KUTextField";
import { common } from "../styles/screenStyles";
import { useDispatch, useSelector } from "react-redux";
import { login, selectUsers } from "../redux/slices/profileSlice";

const BG_IMG = "https://i.ibb.co/C1L3wSC/13186366-5125962.jpg";
const LOGO_IMG = "https://i.ibb.co/yyzQ43h/KU-Logo-PNG.png";

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const users = useSelector(selectUsers);
  const dispatch = useDispatch();

  const onPressLogin = () => {
    if (users.length === 0) {
      Alert.alert("Alert", "No user in the system yet");
      return;
    }
    dispatch(login({ username, password }));
    const ok = users.find(
      (u) => u.username === username && u.password === password
    );
    if (ok) {
      navigation.replace("Profile");
    } else {
      Alert.alert("Alert", "Wrong username or password");
    }
  };

  return (
    <SafeAreaView style={common.container}>
      <ImageBackground
        source={{ uri: BG_IMG }}
        style={common.background}
        resizeMode="cover"
      >
        <View style={common.centerBox}>
          <View style={common.whiteBox}>
            <Image source={{ uri: LOGO_IMG }} style={common.logo} />

            <KUTextField
              value={username}
              onChangeText={setUsername}
              placeholder="Username"
            />
            <KUTextField
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              secureTextEntry
            />

            {/* Login button */}
            <TouchableOpacity style={common.button} onPress={onPressLogin}>
              <Text style={common.buttonText}>Login</Text>
            </TouchableOpacity>

            {/* Register link under Login */}
            <TouchableOpacity onPress={() => navigation.navigate("Register")}>
              <Text
                style={{
                  fontSize: 18,
                  color: "#007bff",
                  textDecorationLine: "underline",
                  marginTop: 10,
                }}
              >
                Register
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}
