import { View, Text, Linking, Alert } from "react-native";
import React, { useEffect } from "react";
import { Button } from "react-native";
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";



const HomeScreen = () => {
  const navigation = useNavigation();
  

  const showAlert=()=>{
    Alert.alert('Delete User','Are you sure to delete?',[
      {
        text:'Cancel',
        style:'cancel'
      },
      {
        text:'Ok',
        onPress:()=>console.log('User Deleted!')
      },
    ])
  }

  return (
    <View>
      <Text style={{ fontSize: 20, margin: 30 }}>HomeScreen</Text>
      <Button
        title="Go to About"
        onPress={() => navigation.navigate("about")}
      ></Button>
      <Button
        title="Go to Users"
        onPress={() => navigation.navigate("users")}
      ></Button>
      <Icon
        name="face-man"
        size={30}
        color="#900"
        onPress={() => Linking.openURL("https://google.com")}
      />
       <Button
        title="show alert"
        onPress={showAlert}
      ></Button>
    </View>
  );
};

export default HomeScreen;
