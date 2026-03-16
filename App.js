import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  Button,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  SectionList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

export default function App() {
  return (
    <>
      {/* buttons */}

      <View style={mystyles.container}>
        {/* <Button title="Click Me!"
        color='#bd33a4'
        disabled
        onPress={()=>alert('hello')}></Button> */}

        {/* <TouchableOpacity
          style={mystyles.btn}
          onPress={() => alert("hello from btn")}
          activeOpacity={0.7}
        >
          <Text style={{fontSize:20,padding:10}}>Click me</Text>
          <Image
            source={require("./assets/img4.jpg")}
            style={{width:100,height:100}}
          ></Image>
        </TouchableOpacity> */}
        {/* <TouchableWithoutFeedback style={mystyles.btn}>
          <Text style={{ fontSize: 20, padding: 10 }}>Click me</Text>
        </TouchableWithoutFeedback> */}
        <Pressable
        onPress={()=>alert('pressed!')} 
        style={({pressed})=>[
          {backgroundColor:pressed?'#98f5ff':'green'},
          mystyles.btn
        ]}>
          <Text style={{ fontSize: 20, padding: 10 }}>Click me</Text>
        </Pressable>
      </View>
    </>
    // implement phone contacts using sectionlist
  );
}

const mystyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#efbbcc", padding: 30 },
  headerStyle: {
    padding: 15,
    color: "white",
    backgroundColor: "#7c0a02",
    fontWeight: "bold",
    fontSize: 20,
  },
  item: {
    backgroundColor: "#ff91af",
    padding: 10,
    marginBottom: 10,
  },
  btn: {
    paddingVerticalL: 20,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderColor: "red",
    borderWidth: 1,
    alignItems: "center",
    marginVertical: 10,
    justifyContent: "center",
  },
});
