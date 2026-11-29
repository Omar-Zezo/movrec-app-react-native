import { Image, TextInput, View } from "react-native";
import { icons } from "../constants/icons";

interface Props {
  placeholder: string;
  onPress?: () => void;
  onChangeText?: (text: string) => void;
  value?: string;
  autoFocus?: boolean;
}

const SearchBar = ({
  onPress,
  placeholder,
  onChangeText,
  value,
  autoFocus,
}: Props) => {
  return (
    <View className="flex-row items-center bg-dark-200 rounded-full px-5 py-4">
      <Image
        source={icons.search}
        className="size-5"
        resizeMode="contain"
        tintColor="#ab8bff"
      />
      <TextInput
        autoFocus={autoFocus}
        className="flex-1 ml-2 text-white"
        onPress={onPress}
        placeholder={placeholder}
        placeholderTextColor="#ab8bff"
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
};

export default SearchBar;
