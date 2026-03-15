import { StatusBar } from "expo-status-bar";
import {
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function App() {
  console.warn("hello!");
  const showinfo = () => {
    // console.error('Text clicked')
    alert("hello from text");
  };
  return (
    // <View
    //   style={{
    //     flex: 1,
    //     flexDirection:'row',
    //     backgroundColor: "#ac70da",
    //     justifyContent: "center",
    //     alignItems: "center",
    //   }}
    // >
    //   <View style={{ width: 100, height: 100, backgroundColor: "red" }}></View>
    //   <View
    //     style={{ width: 100, height: 100, backgroundColor: "green" }}
    //   ></View>
    //   <View
    //     style={{ width: 100, height: 100, backgroundColor: "yellow" }}
    //   ></View>
    // </View>
    <>
      {/* <ScrollView>
    <View style={{height:300,width:'100%',backgroundColor:'red'}}></View>
    <View style={{height:400,width:'100%',backgroundColor:'green'}}></View>
    <View style={{height:400,width:'100%',backgroundColor:'yellow'}}></View>
    </ScrollView> */}
      {/* <ScrollView horizontal>
    <View style={{width:300,height:'100%',backgroundColor:'red'}} ></View>
    <View style={{width:300,height:'100%',backgroundColor:'green'}}></View>
    <View style={{width:300,height:'100%',backgroundColor:'yellow'}}></View>
    </ScrollView> */}

      {/* <View>
        <Text onPress={showinfo} 
        style={{ marginHorizontal: 16, fontSize: 24,color:'red' }}>
          hello from <Text style={{backgroundColor:'green'}}>reactnative</Text>
        </Text>
      </View> */}
      {/* <View> */}
      {/* <SafeAreaView style={{marginTop:Platform.OS=='android'?10:0}}> */}
      {/* <Text onPress={showinfo} style={{ fontSize: 24, color: "red" ,marginTop:}}>
            hello from reactnative
          </Text > */}
      {/* </SafeAreaView> */}
      {/* </View> */}
      {/* <View
        style={{
          flex: 1,
          backgroundColor: "#ac70da",
        }}
      >
        <View style={{ width: 100, height: 100, backgroundColor: "red" }}>
          <View
            style={{
              width: 100,
              height: 100,
              backgroundColor: "yellow",
              position: "absolute",
              bottom: 0,
              left: 20,
              top: 10,
            }}
          ></View>
        </View>
      </View> */}
      {/* local or url */}
      {/* <Image
        source={require("./assets/img4.jpg")}
        style={{ width: 400, height: 400 }}
      ></Image> */}
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1471899236350-e3016bf1e69e?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zmxvd2VyfGVufDB8fDB8fHww",
        }}
        style={{ width: 400, height: 400 }}
      ></Image>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
