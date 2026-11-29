import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { icons } from "../../../constants/icons";
import { fetchMovieDetails } from "../../../services/api";

export default function MovieDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const {
    data: movie,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["movieDetails", id],
    queryFn: () => fetchMovieDetails(id as string),
  });

  const calcMovieTime = (time: number) => {
    const hours = Math.floor(time / 60);
    const min = time % 60;

    return hours > 0 ? `${hours}h ${min}m` : `${min}m`;
  };

  let content = (
    <>
      <StatusBar hidden={true} />
      <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
        <View>
          {/* <Image
          source={images.headerGradient}
          className="absolute z-0 w-full h-[44px]"
        /> */}
          <Image
            className="w-full h-[550px]"
            resizeMode="stretch"
            source={{
              uri: movie?.poster_path
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                : "https://placehold.co/600x400/1a1a1a/FFFFFF.png",
            }}
          />

          <View className="justify-center gap-y-4 mt-5 px-5">
            <Text className="text-xl text-white font-bold">{movie?.title}</Text>
            <View className="flex-row items-center gap-x-4">
              <Text className="text-sm text-light-200">
                {movie?.release_date.split("-")[0]}
              </Text>
              {movie?.runtime && (
                <Text className="text-sm text-light-200">
                  {calcMovieTime(movie.runtime)}
                </Text>
              )}
            </View>

            <View className="flex-row items-center gap-2.5">
              <View className="flex-row items-center gap-x-5 py-2 px-2.5 rounded-[4px] bg-dark-100">
                <Image source={icons.star} className="size-5" />
                <Text className="text-white text-sm font-semibold">
                  {Math.round(movie?.vote_average ?? 0)}/
                  <Text className="text-light-200">
                    10 (${movie?.vote_count ?? 0})
                  </Text>
                </Text>
              </View>

              <View className="flex-row items-center justify-center gap-x-2 py-2 px-2.5 rounded-[4px] bg-dark-100">
                <Image
                  source={icons.trendArrow}
                  tintColor={"#A8B5DB"}
                  className="size-5"
                />
                <Text className="text-white text-sm font-semibold">1</Text>
              </View>
            </View>

            <View className="w-[353px] gap-y-6">
              <View className="gap-y-4">
                <Text className="text-light-200 text-sm">Overview</Text>
                <Text className="text-sm text-white leading-6">
                  {movie?.overview}
                </Text>
              </View>

              <View className="flex-row gap-x-8">
                <View className="gap-y-4">
                  <Text className="text-sm text-light-200">Release date</Text>
                  <Text className="text-sm text-light-100 font-semibold">
                    {movie?.release_date}
                  </Text>
                </View>

                <View className="gap-y-4">
                  <Text className="text-sm text-light-200">Status</Text>
                  <Text className="text-sm text-light-100 font-semibold">
                    {movie?.status}
                  </Text>
                </View>
              </View>

              <View className="gap-y-4">
                <Text className="text-sm text-light-200">Generes</Text>
                <View className="flex-row gap-4 items-center">
                  {movie?.genres.map((gen) => (
                    <View
                      key={gen.id}
                      className="py-1.5 px-2.5 rounded-[4px] bg-dark-100"
                    >
                      <Text className="text-white text-sm font-semibold">
                        {gen.name}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>

              <View className="flex-row gap-x-8">
                <View className="gap-y-4">
                  <Text className="text-sm text-light-200">Budget</Text>
                  <Text className="text-sm text-light-100 font-semibold">
                    {Math.ceil(movie?.budget ? movie.budget / 1_000_000 : 0)}{" "}
                    million
                  </Text>
                </View>

                <View className="gap-y-4">
                  <Text className="text-sm text-light-200">Revenue</Text>
                  <Text className="text-sm text-light-100 font-semibold">
                    {Math.ceil(movie?.revenue ? movie.revenue / 1_000_000 : 0)}{" "}
                    million
                  </Text>
                </View>
              </View>

              <View className="gap-2">
                <Text className="text-sm text-light-200">Countries</Text>

                <Text className="text-sm text-light-100">
                  {movie?.production_countries
                    .map((country) => country.name)
                    .join(" . ") || "N/A"}
                </Text>
              </View>

              <View className="gap-2">
                <Text className="text-sm text-light-200">
                  Production Companies
                </Text>

                <Text className="text-sm text-light-100">
                  {movie?.production_companies
                    .map((comp) => comp.name)
                    .join(" . ") || "N/A"}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
      <TouchableOpacity
        onPress={() => router.back()}
        className="absolute left-0 right-0 mx-5 z-50 bottom-5 py-2.5 px-5 mt-2 flex-row justify-center items-center gap-1 bg-accent rounded-[4px]"
      >
        <Image
          source={icons.arrow}
          className="rotate-180 size-5"
          tintColor="#121212"
        />
        <Text className="text-[#121212] text-sm font-semibold">Go Back</Text>
      </TouchableOpacity>
    </>
  );

  if (isLoading) {
    content = (
      <ActivityIndicator
        size="large"
        color="#0000ff"
        className="mt-10 self-center"
      />
    );
  }

  if (isError) {
    content = <Text className="text-white">Error: {error.message}</Text>;
  }

  return <View className="bg-primary flex-1">{content}</View>;
}
