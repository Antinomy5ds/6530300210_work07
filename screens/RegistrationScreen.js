import React, { useState } from "react";
import {
  View,
  ImageBackground,
  Image,
  Text,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import KUTextField from "../components/KUTextField";
import { common } from "../styles/screenStyles";
import { useDispatch } from "react-redux";
import { addProfile } from "../redux/slices/profileSlice";

const BG_IMG = "https://i.ibb.co/C1L3wSC/13186366-5125962.jpg";
const LOGO_IMG = "https://i.ibb.co/yyzQ43h/KU-Logo-PNG.png";

export default function RegistrationScreen({ navigation }) {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [studentid, setStudentid] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();

  const onRegister = () => {
    if (!firstname || !lastname || !studentid || !username || !password) return;
    dispatch(
      addProfile({ firstname, lastname, studentid, username, password }) 
    );
    navigation.replace("Login"); 
  };

  const onCancel = () => {
    navigation.goBack(); 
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
            <Text style={common.header}>Registration</Text>

            <KUTextField
              value={firstname}
              onChangeText={setFirstname}
              placeholder="First name"
            />
            <KUTextField
              value={lastname}
              onChangeText={setLastname}
              placeholder="Last name"
            />
            <KUTextField
              value={studentid}
              onChangeText={setStudentid}
              placeholder="Student ID"
            />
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

            <View style={common.row}>
              <TouchableOpacity style={common.button} onPress={onRegister}>
                <Text style={common.buttonText}>Register</Text>
              </TouchableOpacity>
              <TouchableOpacity style={common.button} onPress={onCancel}>
                <Text style={common.buttonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}
