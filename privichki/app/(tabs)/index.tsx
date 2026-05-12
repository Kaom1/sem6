import { useState, useEffect } from "react";
import { View, Text, TextInput, Button } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function HomeScreen() {
  const [name, setName] = useState("");
  const [habits, setHabits] = useState<string[]>([]);

  useEffect(() => {
    loadHabits();
  }, []);

  async function loadHabits() {
    let data = await AsyncStorage.getItem("habits");
    if (data != null) {
      setHabits(JSON.parse(data));
    }
  }

  async function addHabit() {
    let newHabits = [...habits, name];
    setHabits(newHabits);
    await AsyncStorage.setItem("habits", JSON.stringify(newHabits));
    
    setName("");
  }

  return (
    <View style={{ padding: 15, backgroundColor: "white", flex: 1 }}>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>Трекер привычек</Text>

      <TextInput
        placeholder="Введите привычку" value={name} onChangeText={setName} style={{ borderWidth: 1, marginTop: 15 }}
      />

      <View style={{ marginTop: 15 }}>
        <Button title="Добавить" onPress={addHabit} />
      </View>

      <Text style={{ fontSize: 18, fontWeight: "bold" }}>Список привычек</Text>

      {habits.map((habit, index) => (
        <Text key={index} style={{ borderWidth: 1, marginTop: 15, padding: 10 }}>
          {index + 1}. {habit}
        </Text>
      ))}
    </View>
  );
}