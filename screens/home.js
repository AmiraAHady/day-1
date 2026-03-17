import { View, Text } from "react-native";
import React from "react";
import { Button } from "react-native";
import { useNavigation } from "@react-navigation/native";

const HomeScreen = () => {
    const navigation=useNavigation()
  return (
    <View>
      <Text style={{fontSize:20,margin:30}}>HomeScreen</Text>
      <Button title="Go to About" onPress={()=>navigation.navigate('about')}></Button>
      <Button title="Go to Users" onPress={()=>navigation.navigate('users')}></Button>
    </View>
  );
};

export default HomeScreen;
