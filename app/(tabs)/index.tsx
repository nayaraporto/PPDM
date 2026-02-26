import { Background } from "@react-navigation/elements";
import { StyleSheet, View, Text, Image, Button } from "react-native";

export default function App() {
  return (

    <View style ={style.conteiner}>

      <Image
      source={{uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsqZ6G0mwrhzwe3OldFdSnSW5G0Mkw_LWBwA&s"}}
      style={style.foto}
      />

      <Text>
        Jovi Maverick
      </Text>

      <Button
      title="Toque aqui..."
      onPress={()=> {
        alert("Olá Jovi!!")
      }}
      />
    </View>


  );
}
const style = StyleSheet.create ({
  conteiner: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",

    borderWidth: 4,
    borderColor: "blue",
    borderRadius: 10,
  },

  foto: {
    width: 200,
     height: 200,
     resizeMode: "contain",
  },


});