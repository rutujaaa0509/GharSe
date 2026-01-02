import React from "react";
import { TextInput, StyleSheet, TextInputProps } from "react-native";
import { colors } from "../theme";

// Define the prop types
interface InputFieldProps {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void; // A function that takes a string
  secureTextEntry?: boolean;  // Optional, default is false
}

export default function InputField({
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
}: InputFieldProps) {
  return (
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      placeholderTextColor="#888"
      value={value}
      onChangeText={onChangeText}
      secureTextEntry={secureTextEntry}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginVertical: 8,
    fontSize: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
});
