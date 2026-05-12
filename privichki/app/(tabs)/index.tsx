import { useState, useEffect } from "react";
import { View, Text, Button } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Link, router } from "expo-router";

export default function HomeScreen() {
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

  async function completeHabit(index) {
    let newHabits = [...habits];
    newHabits.splice(index);
    setHabits(newHabits);
    await AsyncStorage.setItem("habits", JSON.stringify(newHabits));
  }

  return (
    <View style={{ padding: 15, backgroundColor: "white", flex: 1 }}>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>
        Трекер привычек
      </Text>
      
      <Link href="/add" style={{ marginTop: 15, color: "blue", fontWeight: "bold", borderWidth: 2, borderColor: "blue", width: 170, textAlign: "center", padding: 2  }}>
        Добавить привычку
      </Link>

      <Text style={{ marginTop: 15, fontSize: 18, fontWeight: "bold" }}>
        Список привычек
      </Text>

      {habits.map((habit, index) => (
        <View key={index} style={{ borderWidth: 1, marginTop: 15, padding: 10, flexDirection: "row", justifyContent: "space-between",}}>
          <Text>
            {index + 1}. {habit}
          </Text>

            <View style={{ width: 120 }}>
              <Button title="Выполнить" onPress={() => completeHabit(index)} />
            </View>
        </View>
      ))}
    </View>
  );
}