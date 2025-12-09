import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function ResultScreen({ route, navigation }) {
  const { tries } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔥 Bravo!</Text>
      <Text style={styles.subtitle}>You cracked the code in {tries} tries!</Text>

      <Button
        title="Play Again"
        onPress={() => navigation.replace("Game")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 20,
    marginBottom: 25,
  },
});
