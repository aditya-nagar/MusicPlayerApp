import { useState } from "react";
import { View, Text, TextInput, Button, FlatList, TouchableOpacity } from "react-native";
import { searchSongs } from "../api/musicApi";
import { playSong } from "../hooks/useAudioPlayer";
import { usePlayerStore } from "../store/playerStore";

export default function HomeScreen() {
  const [query, setQuery] = useState("");
  const [songs, setSongs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const setSong = usePlayerStore((s) => s.setSong);
  const addToQueue = usePlayerStore((s) => s.addToQueue);

  const handleSearch = async () => {
    if (!query.trim() || loading) return;

    setLoading(true);

    try {
      const results = await searchSongs(query);

      // remove duplicates by id
      const uniqueSongs = Array.from(
        new Map(results.map((song: any) => [song.id, song])).values()
      );

      setSongs(uniqueSongs);
    } catch (err) {
      console.log("Search error", err);
    }

    setLoading(false);
  };

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        backgroundColor: "#0f172a"
      }}
    >
      {/* SEARCH INPUT */}
      <TextInput
        placeholder="Search songs..."
        placeholderTextColor="#94a3b8"
        value={query}
        onChangeText={setQuery}
        style={{
          borderWidth: 1,
          padding: 12,
          marginBottom: 15,
          borderRadius: 12,
          backgroundColor: "#1e293b",
          color: "white",
          borderColor: "#334155"
        }}
      />

      <Button title={loading ? "Searching..." : "Search"} onPress={handleSearch} />

      {/* LOADING TEXT */}
      {loading && (
        <Text style={{ color: "#94a3b8", marginTop: 15 }}>
          Fetching songs...
        </Text>
      )}

      {/* EMPTY MESSAGE */}
      {!loading && songs.length === 0 && query !== "" && (
        <Text style={{ color: "#94a3b8", marginTop: 15 }}>
          No songs found
        </Text>
      )}

      {/* SONG LIST */}
      <FlatList
        data={songs}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const audioUrl = item.downloadUrl?.at(-1)?.link;

          const song = {
            id: item.id,
            name: item.name,
            artist: item.primaryArtists,
            image: item.image[2].link,
            url: audioUrl
          };

          return (
            <View
              style={{
                marginTop: 15,
                paddingBottom: 10,
                borderBottomWidth: 1,
                borderBottomColor: "#1e293b"
              }}
            >
              {/* PLAY SONG */}
              <TouchableOpacity
                onPress={() => {
                  if (!audioUrl) return;
                  setSong(song);
                  playSong(audioUrl);
                }}
              >
                <Text
                  style={{
                    fontWeight: "bold",
                    color: "white",
                    fontSize: 16
                  }}
                >
                  {item.name}
                </Text>

                <Text style={{ color: "#94a3b8" }}>
                  {item.primaryArtists}
                </Text>
              </TouchableOpacity>

              {/* ADD TO QUEUE */}
              <TouchableOpacity
                onPress={() => {
                  if (!audioUrl) return;
                  addToQueue(song);
                }}
              >
                <Text style={{ color: "#38bdf8", marginTop: 6 }}>
                  + Add to Queue
                </Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
}