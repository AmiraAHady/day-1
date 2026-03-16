import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  FlatList,
  ScrollView,
  SectionList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
const myComponents = [
  {
    id: "0",
    title: "basic comps",
    data: [
      { id: "0", text: "View" },
      { id: "1", text: "Text" },
      { id: "2", text: "Image" },
    ],
  },
  {
    id: "1",
    title: "List comps",
    data: [
      { id: "3", text: "ScrollView" },
      { id: "4", text: "ListView" },
    ],
  },
];
export default function App() {
  return (
    <>
      <SectionList
        sections={myComponents}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={mystyles.headerStyle}>{title}</Text>
        )}
        renderItem={({ item: { text } }) => (
          <Text style={mystyles.item}>{text}</Text>
        )}
        keyExtractor={({id})=>id}
      ></SectionList>
    </>
  );
}

const mystyles = StyleSheet.create({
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
});
