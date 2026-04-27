import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function RootLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "#007BFF" }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Carrinhos",
          tabBarIcon: ({ color }) => <Ionicons name="cart" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="cadastro"
        options={{
          title: "Cadastrar",
          tabBarIcon: ({ color }) => <Ionicons name="add-circle" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="cache"
        options={{
          title: "Cache",
          tabBarIcon: ({ color }) => <Ionicons name="save" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
