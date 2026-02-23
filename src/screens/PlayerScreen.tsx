import { View, Text, Image, TouchableOpacity } from "react-native";
import Slider from "@react-native-community/slider";
import { useEffect, useState } from "react";
import { usePlayerStore } from "../store/playerStore";
import {
  setOnPlaybackStatusUpdate,
  seekTo,
  togglePlayPause
} from "../hooks/useAudioPlayer";

export default function PlayerScreen() {
  const {
    currentSong, isPlaying, togglePlay, playNext, playPrev, shuffle, repeat, toggleShuffle, toggleRepeat
  } = usePlayerStore();

  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(1);

  useEffect(() => {
    setOnPlaybackStatusUpdate((status: any) => {
      if (status.isLoaded) {
        setPosition(status.positionMillis);
        setDuration(status.durationMillis || 1);
      }
    });
  }, []);

  if (!currentSong) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>No song selected</Text>
      </View>
    );
  }

  const format = (millis: number) => {
    const totalSeconds = Math.floor(millis / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  return (
    <View style={{
        flex:1,
        alignItems:"center",
        justifyContent:"center",
        padding:20,
        backgroundColor:"#020617"
    }}>

      {/* ALBUM IMAGE */}
      <Image
        source={{ uri: currentSong.image }}
        style={{ width: 250, height: 250, borderRadius: 20 }}
      />

      {/* SONG INFO */}
      <Text style={{ fontSize:24, fontWeight:"bold", marginTop:20, color:"white" }}>
        {currentSong.name}
      </Text>

      <Text style={{ color:"#94a3b8", marginTop:5 }}>
        {currentSong.artist}
      </Text>

      {/* SEEK BAR */}
      <Slider
        style={{ width: "100%", marginTop: 30 }}
        minimumValue={0}
        maximumValue={duration}
        value={position}
        onSlidingComplete={seekTo}
      />

      {/* TIME DISPLAY */}
      <View style={{
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-between"
      }}>
        <Text>{format(position)}</Text>
        <Text>{format(duration)}</Text>
      </View>

      {/* CONTROLS */}
      <View style={{
        flexDirection: "row",
        marginTop: 40,
        alignItems: "center"
      }}>

        {/* PREVIOUS */}
        <TouchableOpacity onPress={playPrev}>
          <Text style={{ fontSize: 28, marginHorizontal: 20 }}>⏮</Text>
        </TouchableOpacity>

        {/* PLAY PAUSE */}
        <TouchableOpacity
          onPress={() => {
            togglePlay();
            togglePlayPause(isPlaying);
          }}
          style={{
            backgroundColor: "black",
            padding: 20,
            borderRadius: 50
          }}
        >
          <Text style={{ color: "white", fontSize: 18 }}>
            {isPlaying ? "Pause" : "Play"}
          </Text>
        </TouchableOpacity>

        {/* NEXT */}
        <TouchableOpacity onPress={playNext}>
          <Text style={{ fontSize: 28, marginHorizontal: 20 }}>⏭</Text>
        </TouchableOpacity>

      </View>

      {/* SHUFFLE + REPEAT */}
      <View style={{ flexDirection: "row", marginTop: 30 }}>

        <TouchableOpacity onPress={toggleShuffle}>
          <Text style={{
            marginHorizontal: 20,
            color: shuffle ? "green" : "gray",
            fontWeight: "bold"
          }}>
            Shuffle
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={toggleRepeat}>
          <Text style={{
            marginHorizontal: 20,
            color: repeat ? "green" : "gray",
            fontWeight: "bold"
          }}>
            Repeat
          </Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}