import { Image, Text, View } from "react-native";
import { icons } from "../../../constants/icons";

export default function saved() {
  return (
    <View className="flex-1 bg-primary px-10">
      <View className="justify-center items-center flex-1 gap-5">
        <Image source={icons.save} className="size-10" tintColor="#FFF" />
        <Text className="text-base text-gray-500">Saved</Text>
      </View>
    </View>
  );
}
