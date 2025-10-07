import React from "react";
import {
  View,
  ImageBackground,
  Image,
  Text,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector, useDispatch } from "react-redux";
import { selectCurrent, logout } from "../redux/slices/profileSlice";
import { common } from "../styles/screenStyles";

const BG_IMG = "https://i.ibb.co/C1L3wSC/13186366-5125962.jpg";
const LOGO_IMG = "https://i.ibb.co/yyzQ43h/KU-Logo-PNG.png";

export default function ProfileScreen({ navigation }) {
  const me = useSelector(selectCurrent);
  const dispatch = useDispatch();

  const backToLogin = () => {
    dispatch(logout());
    navigation.replace("Login");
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
            <Text style={common.header}>Profile</Text>
            {me ? (
              <View style={{ alignItems: "center", gap: 6 }}>
                <Text style={{ fontSize: 20 }}>Firstname: {me.firstname}</Text>
                <Text style={{ fontSize: 20 }}>Lastname: {me.lastname}</Text>
                <Text style={{ fontSize: 20 }}>Student ID: {me.studentid}</Text>
              </View>
            ) : (
              <Text style={{ fontSize: 20 }}>(No data)</Text>
            )}

            <TouchableOpacity
              style={[common.button, { marginTop: 14 }]}
              onPress={backToLogin}
            >
              <Text style={common.buttonText}>Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}
