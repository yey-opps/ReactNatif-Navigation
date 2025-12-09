import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function GameScreen({ navigation }) {
  const [secret] = useState("1234");
  const [guess, setGuess] = useState("");
  const [score, setScore] = useState(null);
  const [tries, setTries] = useState(0);

  const checkGuess = () => {
    if (guess.length !== 4) {
      alert("Enter exactly 4 digits 😭");
      return;
    }

    setTries((t) => t + 1);

    let total = 0;
    for (let i = 0; i < 4; i++) {
      total += guess[i] === secret[i] ? 1 : -1;
    }
    setScore(total);

    if (guess === secret) {
      navigation.navigate("Result", { tries });
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Guess the 4-digit code</Text>

      <TextInput
        style={styles.input}
        maxLength={4}
        keyboardType="numeric"
        value={guess}
        onChangeText={setGuess}
        placeholder="Enter 4 digits"
      />

      <Button title="Submit" onPress={checkGuess} />

      {score !== null && <Text style={styles.score}>Score: {score}</Text>}
      <Text style={{ marginTop: 10 }}>Tries: {tries}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold",
  },
  input: {
    width: 150,
    height: 50,
    borderWidth: 1,
    borderColor: "black",
    backgroundColor: "white",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 15,
    fontSize: 20,
    textAlign: "center",
    color: "black",
  },
  score: {
    marginTop: 15,
    fontSize: 20,
    color: "black",
  },
});
