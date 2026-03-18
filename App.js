import { createStackNavigator } from "@react-navigation/stack";
import { StyleSheet, View } from "react-native";
import StaticStack from "./navigation/staticstack";
import DynamicStack from "./navigation/dynamicStack";
import { NavigationContainer } from "@react-navigation/native";
import DynamicToptabs from "./navigation/dynamicToptabs";
import DynamicDrawer from "./navigation/dynamicDrawer";
import UsersContextProvider from "./contexts/usersContextProvider";

export default function App() {
  return (
    //  <StaticStack></StaticStack>
    <UsersContextProvider>
      <NavigationContainer>
        <DynamicStack></DynamicStack>
        {/* <DynamicToptabs></DynamicToptabs> */}
        {/* <DynamicDrawer></DynamicDrawer> */}
      </NavigationContainer>
    </UsersContextProvider>
  );
}
