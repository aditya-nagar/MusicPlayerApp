import { useEffect } from "react";
import AppNavigator from "./src/navigation/AppNavigator";
import { usePlayerStore } from "./src/store/playerStore";

export default function App() {
  const loadQueue = usePlayerStore((s) => s.loadQueue);

  useEffect(() => {
    loadQueue();
  }, []);

  return <AppNavigator />;
}