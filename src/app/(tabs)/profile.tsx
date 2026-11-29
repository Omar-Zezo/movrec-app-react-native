import { Image, Text, View } from "react-native";
import { icons } from "../../../constants/icons";

export default function profile() {
  return (
    <View className="flex-1 bg-primary px-10">
      <View className="justify-center items-center flex-1 gap-5">
        <Image source={icons.person} className="size-10" tintColor="#FFF" />
        <Text className="text-base text-gray-500">Profile</Text>
      </View>
    </View>
  );
}
