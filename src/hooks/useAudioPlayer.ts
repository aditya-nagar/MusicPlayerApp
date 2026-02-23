import { Audio } from "expo-av";

let sound: Audio.Sound | null = null;
let statusCallback: any = null;

export const setOnPlaybackStatusUpdate = (callback: any) => {
  statusCallback = callback;
};

export const playSong = async (url: string) => {
  try {
    if (sound) {
      await sound.unloadAsync();
      sound = null;
    }

    const { sound: newSound } = await Audio.Sound.createAsync(
      { uri: url },
      { shouldPlay: true },
      statusCallback
    );

    sound = newSound;
  } catch (err) {
    console.log("Audio Error:", err);
  }
};

export const togglePlayPause = async (isPlaying: boolean) => {
  if (!sound) return;

  if (isPlaying) await sound.pauseAsync();
  else await sound.playAsync();
};

export const seekTo = async (position: number) => {
  if (sound) await sound.setPositionAsync(position);
};