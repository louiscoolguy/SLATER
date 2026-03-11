import React from "react";
import { ScrollView, StyleSheet, Text, View, Button } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  let backgroundColor = "#fff"; // Default background color

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View>
          <Text style={styles.header}>Hello world!</Text>
        </View>
        <View style={styles.button}>
          <Button title="Click me" onPress={() => alert("Button pressed!")} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    marginTop: 20,
    textAlign: "center",
    fontSize: 24,
    fontWeight: "bold",
  },
  button: {
    marginTop: "50%",
    width: "50%",
    alignSelf: "center",
  },
  container: { flex: 1 },
});
