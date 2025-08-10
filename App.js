import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
} from "react-native";

export default function App() {
  const handleGetStarted = () => {
    alert("Get Started pressed!");
  };

  return (
    <ImageBackground
      source={require("./assets/car.jpg")} // <-- place your image in assets folder
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        {/* App Title */}
        <Text style={styles.title}>ZeroRUSH</Text>

        {/* Subtitle */}
        <Text style={styles.subtitle}>
          Traffic Spacing and Management System with Parking Space Detection
        </Text>

        {/* Spacer */}
        <View style={{ flex: 1 }} />

        {/* Get Started Button */}
        <TouchableOpacity style={styles.button} onPress={handleGetStarted}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)", // Dark overlay for text visibility
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 100,
  },
  subtitle: {
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
    marginTop: 10,
  },
  button: {
    backgroundColor: "#5340A2",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginBottom: 50,
  },
  buttonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
