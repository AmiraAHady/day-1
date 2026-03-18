import { View, Text, Button } from "react-native";
import React from "react";
import { useNavigation } from "@react-navigation/native";



const AboutScreen = () => {
  const navigation = useNavigation()
 
  return (
    <View>
      <Text style={{ fontSize: 20, margin: 30 }}>AboutScreen</Text>
      <Button
        title="Go to Home"
        onPress={() => navigation.navigate("home")}
      ></Button>
    </View>
  );
};

export default AboutScreen;
