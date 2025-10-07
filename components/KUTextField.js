import React from "react";
import { View, TextInput } from "react-native";
import { fieldStyles } from "../styles/kuTextFieldStyles";

export default function KUTextField({
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
}) {
  return (
    <View style={fieldStyles.wrapper}>
      <TextInput
        style={fieldStyles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#666"
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
}
