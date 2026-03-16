import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import mystyles from "./style";
import Box from "./components/box";
const COLORS = [
  { colorName: "Black", hexCode: "#000000" },
  { colorName: "Red", hexCode: "#FF0000" },
  { colorName: "Lime", hexCode: "#00FF00" },
  { colorName: "Blue", hexCode: "#0000FF" },
  { colorName: "Yellow", hexCode: "#FFFF00" },
  { colorName: "Cyan", hexCode: "#00FFFF" },
  { colorName: "Silver", hexCode: "#C0C0C0" },
  { colorName: "Gray", hexCode: "#808080" },
  { colorName: "Maroon", hexCode: "#800000" },
  { colorName: "Olive", hexCode: "#808000" },
  { colorName: "Green", hexCode: "#008000" },
  { colorName: "Purple", hexCode: "#800080" },
  { colorName: "Teal", hexCode: "#008080" },
  { colorName: "Navy", hexCode: "#000080" },
  { colorName: "Orange", hexCode: "#FFA500" },
  { colorName: "AliceBlue", hexCode: "#F0F8FF" },
  { colorName: "AntiqueWhite", hexCode: "#FAEBD7" },
  { colorName: "Aquamarine", hexCode: "#7FFFD4" },
  { colorName: "Azure", hexCode: "#F0FFFF" },
  { colorName: "Beige", hexCode: "#F5F5DC" },
  { colorName: "Bisque", hexCode: "#FFE4C4" },
  { colorName: "BlanchedAlmond", hexCode: "#FFEBCD" },
  { colorName: "BlueViolet", hexCode: "#8A2BE2" },
  { colorName: "Brown", hexCode: "#A52A2A" },
  { colorName: "BurlyWood", hexCode: "#DEB887" },
  { colorName: "CadetBlue", hexCode: "#5F9EA0" },
  { colorName: "Chartreuse", hexCode: "#7FFF00" },
  { colorName: "Chocolate", hexCode: "#D2691E" },
  { colorName: "Coral", hexCode: "#FF7F50" },
  { colorName: "CornflowerBlue", hexCode: "#6495ED" },
  { colorName: "Cornsilk", hexCode: "#FFF8DC" },
  { colorName: "Crimson", hexCode: "#DC143C" },
  { colorName: "DarkBlue", hexCode: "#00008B" },
  { colorName: "DarkCyan", hexCode: "#008B8B" },
  { colorName: "DarkGoldenRod", hexCode: "#B8860B" },
  { colorName: "DarkGray", hexCode: "#A9A9A9" },
  { colorName: "DarkGreen", hexCode: "#006400" },
  { colorName: "DarkKhaki", hexCode: "#BDB76B" },
  { colorName: "DarkMagenta", hexCode: "#8B008B" },
  { colorName: "DarkOliveGreen", hexCode: "#556B2F" },
  { colorName: "DarkOrange", hexCode: "#FF8C00" },
  { colorName: "DarkOrchid", hexCode: "#9932CC" },
  { colorName: "DarkRed", hexCode: "#8B0000" },
  { colorName: "DarkSalmon", hexCode: "#E9967A" },
  { colorName: "DarkSeaGreen", hexCode: "#8FBC8F" },
  { colorName: "DarkSlateBlue", hexCode: "#483D8B" },
  { colorName: "DarkSlateGray", hexCode: "#2F4F4F" },
  { colorName: "DeepPink", hexCode: "#FF1493" },
  { colorName: "DeepSkyBlue", hexCode: "#00BFFF" },
  { colorName: "DodgerBlue", hexCode: "#1E90FF" },
  { colorName: "FireBrick", hexCode: "#B22222" },
  { colorName: "FloralWhite", hexCode: "#FFFAF0" },
  { colorName: "ForestGreen", hexCode: "#228B22" },
  { colorName: "Gainsboro", hexCode: "#DCDCDC" },
  { colorName: "Gold", hexCode: "#FFD700" },
  { colorName: "GoldenRod", hexCode: "#DAA520" }
];
export default function App() {
  return (
    <>
      <FlatList
        data={COLORS}
        renderItem={({ item }) => <Box {...item}></Box>}
        ListHeaderComponent={
          <Text style={mystyles.headerText}>
            Here are some boxes of differant colors
          </Text>
        }
        keyExtractor={({hexCode})=>hexCode}
        ItemSeparatorComponent={<View style={{height:10,backgroundColor:'black'}}></View>}
        ListEmptyComponent={<Text style={{fontSize:20,marginTop:40}}>No Data</Text>}
      ></FlatList>

      {/* <ScrollView style={mystyles.container}>
        <Text style={mystyles.headerText}>
          Here are some boxes of differant colors
        </Text>

        {COLORS.map((obj) => (
          <Box {...obj} key={obj.hexCode}></Box>
        ))} */}

      {/* <Box colorName="Amethyst" hexCode="#9966cc"></Box>
        <Box colorName=">Baby Pink" hexCode="#f4c2c2"></Box>
        <Box colorName="Azure4" hexCode="#838b8b"></Box>
        <Box colorName="Barn Red" hexCode="#7c0a02"></Box> */}

      {/* <View style={[mystyles.boxView, { backgroundColor: "#9966cc" }]}>
          <Text style={mystyles.boxText}>Amethyst #9966cc</Text>
        </View>
        <View style={[mystyles.boxView, { backgroundColor: "#f4c2c2" }]}>
          <Text style={mystyles.boxText}>Baby Pink #f4c2c2</Text>
        </View>
        <View style={[mystyles.boxView, { backgroundColor: "#838b8b" }]}>
          <Text style={mystyles.boxText}>Azure4 #838b8b</Text>
        </View>
        <View style={[mystyles.boxView, { backgroundColor: "#7c0a02" }]}>
          <Text style={mystyles.boxText}>Barn Red #7c0a02</Text>
        </View> */}
      {/* </ScrollView> */}
    </>
  );
}

// const mystyles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#e5e5e5", padding: 10 },
//   headerText: { marginVertical: 10, fontSize: 20, fontWeight: "bold" },
//   boxText: {
//     color: "white",
//     fontWeight: "bold",
//     fontSize: 15,
//     textAlign: "center",
//   },
//   boxView: {
//     padding: 12,
//     marginHorizontal: 7,
//     borderRadius: 5,
//     marginBottom: 13,
//   },
//   // view2: {
//   //   backgroundColor: "#f4c2c2",
//   //   padding: 12,
//   //   marginHorizontal: 7,
//   //   borderRadius: 5,
//   //   marginBottom: 13,
//   // },
// });
