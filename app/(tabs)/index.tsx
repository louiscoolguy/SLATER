import LofiPlayer from "@/components/LofiPlayer";
import StickyNote from "@/components/StickyNote";
import { RANKS } from "@/constants/ranks";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [streak, setStreak] = useState(0);
  const [rank, setRank] = useState(RANKS[0]);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    updateRank();
  }, [streak]);

  const loadData = async () => {
    const savedStreak = await AsyncStorage.getItem("streak");
    if (savedStreak) setStreak(parseInt(savedStreak, 10));
  };

  const updateRank = () => {
    const newRank = RANKS.findLast((r) => streak >= r.minStreak) || RANKS[0];
    setRank(newRank);
  };

  const incrementStreak = () => {
    const newStreak = streak + 1;
    setStreak(newStreak);
    AsyncStorage.setItem("streak", newStreak.toString());
  };

  const resetStreak = () => {
    setStreak(0);
    AsyncStorage.setItem("streak", "0");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Slater</Text>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Streak</Text>
            <Text style={styles.statValue}>{streak} Days</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Rank</Text>
            <Text style={styles.statValue}>{rank.name}</Text>
          </View>
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            gap: 10,
            marginBottom: 20,
          }}
        >
          <TouchableOpacity onPress={incrementStreak}>
            <Text style={{ color: "blue" }}>+ Streak</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={resetStreak}>
            <Text style={{ color: "red" }}>Reset</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Focus Music</Text>
          <LofiPlayer />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Daily Journal</Text>
          <StickyNote />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  scrollContent: { padding: 20 },
  header: { marginBottom: 30, alignItems: "center" },
  title: { fontSize: 32, fontWeight: "bold", color: "#333" },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 30,
  },
  statBox: {
    alignItems: "center",
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
    width: "45%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  statLabel: { fontSize: 14, color: "#666", marginBottom: 5 },
  statValue: { fontSize: 20, fontWeight: "bold", color: "#333" },
  section: { marginBottom: 30 },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 15,
    color: "#333",
  },
});
