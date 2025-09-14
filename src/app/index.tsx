import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

export default function Home() {
  return (
    <View className="flex-1 items-center justify-center ">
      <Link href="/camera" className=" text-white">
        Open Camera
      </Link>
    </View>
  );
}
