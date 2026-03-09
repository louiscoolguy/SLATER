import { Ionicons } from "@expo/vector-icons";
import { createAudioPlayer } from "expo-audio";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const TRACKS = [
  {
    name: "Chill Beats",
    uri: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    name: "Focus Flow",
    uri: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
];

export default function LofiPlayer() {
  const [player, setPlayer] = useState<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

  async function playSound(index: number) {
    if (player) {
      player.remove();
    }

    const newPlayer = createAudioPlayer({
      uri: TRACKS[index].uri,
    });

    setPlayer(newPlayer);

    newPlayer.play();
    setIsPlaying(true);
    setCurrentTrackIndex(index);
  }

  function togglePlay() {
    if (!player) {
      playSound(currentTrackIndex);
      return;
    }

    if (isPlaying) {
      player.pause();
      setIsPlaying(false);
    } else {
      player.play();
      setIsPlaying(true);
    }
  }

  useEffect(() => {
    return () => {
      if (player) {
        player.remove();
      }
    };
  }, [player]);

  return (
    <View style={styles.container}>
      <Text style={styles.trackName}>{TRACKS[currentTrackIndex].name}</Text>

      <View style={styles.controls}>
        <TouchableOpacity
          onPress={() =>
            playSound((currentTrackIndex - 1 + TRACKS.length) % TRACKS.length)
          }
        >
          <Ionicons name="play-skip-back" size={30} color="#333" />
        </TouchableOpacity>

        <TouchableOpacity onPress={togglePlay}>
          <Ionicons
            name={isPlaying ? "pause" : "play"}
            size={40}
            color="#333"
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => playSound((currentTrackIndex + 1) % TRACKS.length)}
        >
          <Ionicons name="play-skip-forward" size={30} color="#333" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  trackName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    color: "#333",
  },
  controls: { flexDirection: "row", gap: 20, alignItems: "center" },
});
