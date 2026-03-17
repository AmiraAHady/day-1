import { View, Text } from "react-native";
import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from "../screens/home";
import UsersScreen from "../screens/users";
import AboutScreen from "../screens/about";
import UserDetailsScreen from "../screens/userDetails";
import DynamicToptabs from "./dynamicToptabs";
import routes from "../utils/routes";

const Stack = createStackNavigator();
const DynamicStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="home" component={DynamicToptabs}
      options={{
        title:'Home Page',
        headerStyle:{backgroundColor:'red'},
        headerTintColor:'green',
        headerTitleAlign:'center',
        headerShown:false
      }}
      ></Stack.Screen>
      <Stack.Screen name={routes.users} component={UsersScreen}></Stack.Screen>
      <Stack.Screen name={routes.about} component={AboutScreen}></Stack.Screen>
      <Stack.Screen name={routes.details} component={UserDetailsScreen}></Stack.Screen>
    </Stack.Navigator>
  );
};

export default DynamicStack;
