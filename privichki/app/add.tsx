import { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Link, router } from "expo-router";

export default function AddScreen() {
  const [name, setName] = useState("");

  async function addHabit() {
    let data = await AsyncStorage.getItem("habits");
    let habits = [];

    if (data != null) {
      habits = JSON.parse(data);
    }

    habits.push(name);
    await AsyncStorage.setItem("habits", JSON.stringify(habits));
    setName("");
    router.replace("/");
  }

  return (
    <View style={{ padding: 15, backgroundColor: "white", flex: 1 }}>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>
        Добавление привычки
      </Text>

      <TextInput placeholder="Введите привычку" value={name} onChangeText={setName} style={{ borderWidth: 1, marginTop: 15 }}/>

      <View style={{ marginTop: 15 }}>
        <Button title="Добавить" onPress={addHabit} />
      </View>
    </View>
  );
}