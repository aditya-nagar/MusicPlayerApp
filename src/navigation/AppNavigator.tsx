import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import MiniPlayer from "../components/MiniPlayer";
import PlayerScreen from "../screens/PlayerScreen";
import QueueScreen from "../screens/QueueScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
  <NavigationContainer>
    <>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Player" component={PlayerScreen} />
        <Stack.Screen name="Queue" component={QueueScreen}/>
      </Stack.Navigator>
      <MiniPlayer />
    </>
  </NavigationContainer>
);
}