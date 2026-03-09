import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import Animated, {
    Extrapolate,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from "react-native-reanimated";

export default function StickyNote() {
  const [text, setText] = useState("");
  const [isFlipped, setIsFlipped] = useState(false);
  const spin = useSharedValue(0);

  React.useEffect(() => {
    AsyncStorage.getItem("journal").then((t) => {
      if (t) setText(t);
    });
  }, []);

  const handleFlip = () => {
    if (isFlipped) {
      spin.value = withTiming(0);
      AsyncStorage.setItem("journal", text);
    } else {
      spin.value = withTiming(180);
    }
    setIsFlipped(!isFlipped);
  };

  const frontAnimatedStyle = useAnimatedStyle(() => {
    const spinVal = interpolate(
      spin.value,
      [0, 180],
      [0, 180],
      Extrapolate.CLAMP,
    );
    return {
      transform: [{ rotateY: `${spinVal}deg` }],
      opacity: spin.value < 90 ? 1 : 0,
    };
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    const spinVal = interpolate(
      spin.value,
      [0, 180],
      [180, 360],
      Extrapolate.CLAMP,
    );
    return {
      transform: [{ rotateY: `${spinVal}deg` }],
      opacity: spin.value >= 90 ? 1 : 0,
    };
  });

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleFlip} activeOpacity={1}>
        <View>
          <Animated.View
            style={[styles.card, styles.front, frontAnimatedStyle]}
          >
            <Text style={styles.label}>Daily Journal</Text>
            <Text style={styles.subLabel}>Tap to write</Text>
          </Animated.View>
          <Animated.View style={[styles.card, styles.back, backAnimatedStyle]}>
            <TextInput
              style={styles.input}
              multiline
              placeholder="Write your 2 sentences..."
              value={text}
              onChangeText={setText}
              maxLength={200}
            />
          </Animated.View>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", height: 200 },
  card: {
    width: 300,
    height: 180,
    backgroundColor: "#fff9c4", // Sticky note yellow
    borderRadius: 10,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
    backfaceVisibility: "hidden",
    position: "absolute",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  front: { zIndex: 1 },
  back: { zIndex: 0 },
  label: { fontSize: 24, fontWeight: "bold", color: "#555" },
  subLabel: { fontSize: 14, color: "#888", marginTop: 5 },
  input: {
    width: "100%",
    height: "100%",
    textAlignVertical: "top",
    fontSize: 16,
    color: "#333",
  },
});
