import { View, Text, TouchableOpacity, Image } from "react-native";
import { usePlayerStore } from "../store/playerStore";
import { useNavigation } from "@react-navigation/native";

export default function MiniPlayer() {
  const { currentSong, isPlaying, togglePlay } = usePlayerStore();
  const navigation = useNavigation<any>();

  if (!currentSong) return null;

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate("Player")}
      activeOpacity={0.9}
      style={{
        position: "absolute",
        bottom: 0,
        width: "100%",
      }}
    >
      <View
        style={{
          backgroundColor:"#020617",
          flexDirection: "row",
          alignItems: "center",
          padding: 10,
          shadowColor:"#000",
          shadowOpacity:0.4,
          shadowRadius:10,
          elevation:10
        }}
      >
        <Image
          source={{ uri: currentSong.image }}
          style={{ width: 50, height: 50, borderRadius: 8 }}
        />

        <View style={{ flex: 1, marginLeft: 10 }}>
          <Text style={{ color: "white" }} numberOfLines={1}>
            {currentSong.name}
          </Text>

          <Text style={{ color: "gray" }} numberOfLines={1}>
            {currentSong.artist}
          </Text>
        </View>

        {/* Play Pause Button */}
        <TouchableOpacity
          onPress={(e) => {
            e.stopPropagation(); // prevents navigation when pressing play
            togglePlay();
          }}
        >
          <Text style={{ color: "white", fontSize: 18 }}>
            {isPlaying ? "Pause" : "Play"}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}