import { View, Text } from "react-native";
import React from "react";
import mystyles from "../style";

const Box = ({colorName,hexCode}) => {
  return (
    <View style={[mystyles.boxView, { backgroundColor: hexCode }]}>
      <Text style={mystyles.boxText}>{colorName} {hexCode}</Text>
    </View>
  );
};

export default Box;
