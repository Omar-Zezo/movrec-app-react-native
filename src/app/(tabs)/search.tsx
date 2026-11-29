import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, Text, View } from "react-native";
import MovieCard from "../../../components/MovieCard";
import SearchBar from "../../../components/SearchBar";
import { icons } from "../../../constants/icons";
import { images } from "../../../constants/images";
import { fetchMovies } from "../../../services/api";

export default function Search() {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery.trim());
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const {
    data: movies,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["search", debouncedQuery],
    queryFn: () => fetchMovies(searchQuery),
    enabled: debouncedQuery.length > 0,
  });

  let content = (
    <View className="flex-1 mt-5">
      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <MovieCard item={item} />}
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: "flex-start",
          gap: 5,
          paddingRight: 5,
          marginBottom: 10,
        }}
        className="mt-2 pb-32"
        ListHeaderComponent={
          <>
            <View className="w-full flex-row justify-center mt-10">
              <Image source={icons.logo} className="w-12 h-10" />
            </View>
            <View className="my-5">
              <SearchBar
                autoFocus={true}
                placeholder="Search movies ..."
                value={searchQuery}
                onChangeText={(text: string) => setSearchQuery(text)}
              />
            </View>
            {searchQuery.trim() && (
              <Text className="text-white text-xl font-bold mb-10">
                Search Result for:{" "}
                <Text className="text-accent">{searchQuery}</Text>
              </Text>
            )}
          </>
        }
        ListEmptyComponent={
          <View className="mt-10 px-5">
            <Text className="text-center text-gray-500">
              {searchQuery.trim() ? "No movies found" : "Search for amovie"}
            </Text>
          </View>
        }
      />
    </View>
  );

  if (isLoading) {
    content = (
      <ActivityIndicator
        size="large"
        color="#0000ff"
        className="mt-20 self-center"
      />
    );
  }

  if (isError) {
    content = <Text className="text-white">Error: {error.message}</Text>;
  }

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute z-0 w-full" />
      {content}
    </View>
  );
}
