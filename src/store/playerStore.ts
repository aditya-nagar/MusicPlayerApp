import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface Song {
  id: string;
  name: string;
  artist: string;
  image: string;
  url: string;
}

interface PlayerState {
  currentSong: Song | null;
  queue: Song[];
  isPlaying: boolean;
  shuffle: boolean;
  repeat: boolean;

  setSong: (song: Song) => void;
  togglePlay: () => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;

  addToQueue: (song: Song) => void;
  removeFromQueue: (id: string) => void;
  loadQueue: () => void;

  playNext: () => void;
  playPrev: () => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentSong: null,
  queue: [],
  isPlaying: false,
  shuffle: false,
  repeat: false,

  setSong: (song) =>
    set({
      currentSong: song,
      isPlaying: true,
    }),

  togglePlay: () =>
    set((state) => ({
      isPlaying: !state.isPlaying,
    })),

  toggleShuffle: () =>
    set((s) => ({ shuffle: !s.shuffle })),

  toggleRepeat: () =>
    set((s) => ({ repeat: !s.repeat })),

  addToQueue: async (song) => {
    const newQueue = [...get().queue, song];
    set({ queue: newQueue });
    await AsyncStorage.setItem("queue", JSON.stringify(newQueue));
  },

  removeFromQueue: async (id) => {
    const newQueue = get().queue.filter((s) => s.id !== id);
    set({ queue: newQueue });
    await AsyncStorage.setItem("queue", JSON.stringify(newQueue));
  },

  loadQueue: async () => {
    const saved = await AsyncStorage.getItem("queue");
    if (saved) set({ queue: JSON.parse(saved) });
  },

  playNext: () => {
    const { queue, currentSong, shuffle } = get();
    if (!queue.length || !currentSong) return;

    if (shuffle) {
      const random = queue[Math.floor(Math.random() * queue.length)];
      set({ currentSong: random });
      return;
    }

    const index = queue.findIndex((s) => s.id === currentSong.id);
    const next = queue[index + 1];
    if (next) set({ currentSong: next });
  },

  playPrev: () => {
    const { queue, currentSong } = get();
    if (!queue.length || !currentSong) return;

    const index = queue.findIndex((s) => s.id === currentSong.id);
    const prev = queue[index - 1];
    if (prev) set({ currentSong: prev });
  },
}));