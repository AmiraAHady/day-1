import { View, Text, Button } from "react-native";
import React, { useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
// import { Icon } from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const UsersScreen = () => {
  const [userList, setUserList] = useState([]);
  const navigation = useNavigation();
  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data) => {
        // console.error(data.users)
        setUserList(data.users);
      });
  }, []);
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
            onPress={() => navigation.navigate("details",u)}
          />
        </Text>
      ))}
      {/* <Button
        title="Go to Home"
        onPress={() => navigation.navigate("home")}
      ></Button> */}
    </View>
  );
};

export default UsersScreen;
