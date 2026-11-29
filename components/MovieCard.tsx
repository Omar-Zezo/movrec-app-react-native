import { Link } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { icons } from "../constants/icons";
import { Movie } from "../interfaces/interfaces";

const MovieCard = ({ item }: { item: Movie }) => {
  return (
    <Link href={`/movies/${item.id}`} asChild>
      <TouchableOpacity className="w-[30%]">
        <Image
          source={{
            uri: item.poster_path
              ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
              : "https://placehold.co/600x400/1a1a1a/FFFFFF.png",
          }}
          className="w-full h-52 rounded-lg"
          resizeMode="cover"
        />
        <Text className="text-white text-sm font-bold mt-2" numberOfLines={1}>
          {item.title}
        </Text>
        <View className="flex-row justify-start items-center gap-x-1">
          <Image source={icons.star} className="size-4" />
          <Text className="text-white text-xs font-bold">
            {Math.round(item.vote_average / 2)}
          </Text>
        </View>
        <View className="flex-row justify-between items-center">
          <Text className="text-xs text-light-300 font-medium mt-1">
            {item.release_date?.split("-")[0]}
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;
