import AsyncStorage from "@react-native-async-storage/async-storage";
import Constants, { ExecutionEnvironment } from "expo-constants";
import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HOURS = Array.from({ length: 24 }, (_, i) => i);

export default function SchedulingScreen() {
  const [tasks, setTasks] = useState<
    Record<number, { text: string; duration: string }>
  >({});
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedHour, setSelectedHour] = useState<number | null>(null);
  const [taskText, setTaskText] = useState("");
  const [taskDuration, setTaskDuration] = useState("60");

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    const savedTasks = await AsyncStorage.getItem("tasks");
    if (savedTasks) setTasks(JSON.parse(savedTasks));
  };

  const handleHourPress = (hour: number) => {
    setSelectedHour(hour);
    setTaskText(tasks[hour]?.text || "");
    setTaskDuration(tasks[hour]?.duration || "60");
    setModalVisible(true);
  };

  const saveTask = async () => {
    if (selectedHour !== null) {
      const newTasks = {
        ...tasks,
        [selectedHour]: { text: taskText, duration: taskDuration },
      };
      setTasks(newTasks);
      await AsyncStorage.setItem("tasks", JSON.stringify(newTasks));

      try {
        const isExpoGo =
          Constants.executionEnvironment === ExecutionEnvironment.StoreClient;

        if (isExpoGo || Platform.OS === "web") {
          Alert.alert("Notice", "Alarms cannot be set in Expo Go or Web.");
          setModalVisible(false);
          return;
        }

        const ExpoAlarm = require("@vall370/expo-alarm").default;

        const now = new Date();
        const alarmDate = new Date();
        alarmDate.setHours(selectedHour);
        alarmDate.setMinutes(0);
        alarmDate.setSeconds(0);

        const durationMins = parseInt(taskDuration, 10) || 60;
        alarmDate.setMinutes(alarmDate.getMinutes() + durationMins);

        if (alarmDate < now) {
          alarmDate.setDate(alarmDate.getDate() + 1);
        }

        await ExpoAlarm.scheduleAlarmAsync({
          identifier: `task-${selectedHour}`,
          title: "Task Finished",
          body: taskText || "Your scheduled task is over.",
          date: alarmDate,
          repeating: false,
        });
        Alert.alert(
          "Alarm Scheduled",
          `Alarm set for ${alarmDate.toLocaleTimeString()}`,
        );
      } catch (error: any) {
        console.error("Alarm error:", error);
        Alert.alert("Error", "Could not schedule alarm. " + error.message);
      }

      setModalVisible(false);
    }
  };

  const renderItem = ({ item }: { item: number }) => (
    <TouchableOpacity
      style={styles.hourRow}
      onPress={() => handleHourPress(item)}
    >
      <Text style={styles.hourText}>{item.toString().padStart(2, "0")}:00</Text>
      <View style={styles.taskBody}>
        {tasks[item] ? (
          <Text style={styles.taskText}>
            {tasks[item].text} ({tasks[item].duration}m)
          </Text>
        ) : (
          <Text style={styles.placeholderText}>+ Add Task</Text>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Scheduling</Text>
      <FlatList
        data={HOURS}
        renderItem={renderItem}
        keyExtractor={(item) => item.toString()}
        contentContainerStyle={styles.listContent}
      />

      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              Edit Task for {selectedHour}:00
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Task Description"
              value={taskText}
              onChangeText={setTaskText}
            />
            <TextInput
              style={styles.input}
              placeholder="Duration (minutes)"
              value={taskDuration}
              onChangeText={setTaskDuration}
              keyboardType="numeric"
            />
            <View style={styles.modalButtons}>
              <Button
                title="Cancel"
                onPress={() => setModalVisible(false)}
                color="red"
              />
              <Button title="Save & Alarm" onPress={saveTask} />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  title: { fontSize: 28, fontWeight: "bold", padding: 20, color: "#333" },
  listContent: { paddingHorizontal: 20, paddingBottom: 20 },
  hourRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  hourText: { fontSize: 16, fontWeight: "bold", width: 60, color: "#555" },
  taskBody: { flex: 1 },
  taskText: { fontSize: 16, color: "#333" },
  placeholderText: { fontSize: 16, color: "#ccc", fontStyle: "italic" },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    width: "80%",
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
    elevation: 5,
  },
  modalTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 15 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
  modalButtons: { flexDirection: "row", justifyContent: "space-between" },
});
