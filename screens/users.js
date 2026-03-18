import { View, Text, Button } from "react-native";
import React, { useContext, useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
// import { Icon } from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { usersContext } from "../contexts/usersContextProvider";
import types from "../utils/types";

const UsersScreen = () => {
  const { userList, dispatch } = useContext(usersContext);
  return (
    <View>
      <Text style={{ fontSize: 20, margin: 30 }}>UsersScreen</Text>

      {userList.map((u) => (
        <Text key={u.id} style={{ fontSize: 20, marginHorizontal: 10 }}>
          {u.username}
          <Icon
            name="face-man"
            size={30}
            color="#900"
            onPress={() => navigation.navigate("details", u)}
          />
        </Text>
      ))}
      <Button
        title="Add User"
        onPress={() =>
          dispatch({
            type: types.addUser,
            payload: { id: 100, username: "Ali" },
          })
        }
      ></Button>
      {/* <Button
        title="Go to Home"
        onPress={() => navigation.navigate("home")}
      ></Button> */}
    </View>
  );
};

export default UsersScreen;
