import { View, Text, FlatList, TouchableOpacity, Image } from "react-native";
import { usePlayerStore } from "../store/playerStore";

export default function QueueScreen() {
  const { queue, removeFromQueue } = usePlayerStore();

  return (
    <View style={{ flex:1, padding:20 }}>
      <FlatList
        data={queue}
        keyExtractor={(item)=>item.id}
        renderItem={({item})=>(
          <View style={{
            flexDirection:"row",
            alignItems:"center",
            marginBottom:15
          }}>
            <Image source={{uri:item.image}} style={{width:50,height:50}}/>

            <View style={{flex:1, marginLeft:10}}>
              <Text>{item.name}</Text>
              <Text style={{color:"gray"}}>{item.artist}</Text>
            </View>

            <TouchableOpacity onPress={()=>removeFromQueue(item.id)}>
              <Text style={{color:"red"}}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}