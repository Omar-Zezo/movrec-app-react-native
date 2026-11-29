import { Tabs } from "expo-router";
import { Image, ImageSource, Text, View } from "react-native";
import { icons } from "../../../constants/icons";
import { images } from "../../../constants/images";

interface Props {
  icon: ImageSource;
  title: string;
  focused: boolean;
}

const TabIcon = ({ icon, title, focused }: Props) => (
  <View
    className={`flex ${focused && "flex-row flex-1 min-w-[112px] min-h-16 overflow-hidden"} mt-4  w-full  justify-center items-center rounded-full`}
  >
    {focused && (
      <Image source={images.highlight} className="size-full absolute z-0" />
    )}
    <Image
      source={icon}
      tintColor={focused ? "#151312" : "#A8B5DB"}
      className="size-5"
    />
    {focused && (
      <Text className="text-secondary text-base font-semibold ml-2">
        {title}
      </Text>
    )}
  </View>
);

export default function _layout() {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {
          width: "100%",
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
        },
        tabBarStyle: {
          backgroundColor: "#0f0d23",
          borderRadius: 50,
          marginHorizontal: 20,
          marginBottom: 36,
          height: 52,
          position: "absolute",
          overflow: "hidden",
          borderWidth: 1,
          borderColor: "#0f0d23",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          title: "Home",
          tabBarIcon: ({ focused }) => {
            return <TabIcon focused={focused} icon={icons.home} title="Home" />;
          },
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          headerShown: false,
          title: "Search",
          tabBarIcon: ({ focused }) => {
            return (
              <TabIcon focused={focused} icon={icons.search} title="Search" />
            );
          },
        }}
      />

      <Tabs.Screen
        name="saved"
        options={{
          headerShown: false,
          title: "Saved",
          tabBarIcon: ({ focused }) => {
            return (
              <TabIcon focused={focused} icon={icons.save} title="Saved" />
            );
          },
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          headerShown: false,
          title: "Profile",
          tabBarIcon: ({ focused }) => {
            return (
              <TabIcon focused={focused} icon={icons.person} title="Profile" />
            );
          },
        }}
      />
    </Tabs>
  );
}
