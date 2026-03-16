// import { StatusBar } from "expo-status-bar";
// import { useEffect, useState } from "react";
// import { StyleSheet, Text, TextInput, View } from "react-native";

// export default function App() {
//   const [email, setEmail] = useState("");
//   const[emailErr,setEmailError]=useState('')
//   const [User, setUser] = useState({ userName: "", age: "" });

//   const handelChange = (value, inputName) => {
//     setUser({ ...User, [inputName]: value });
//   };

//   useEffect(()=>{
//     if(email.length==0){
//       setEmailError('Email is required')
//     }else if (!(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/).test(email)){
//       setEmailError('Email is Not Valid')
//     }else{
//       setEmailError('')
//     }
//   },[email])
//   return (
//     <>
//       <View style={{ backgroundColor: "#a6cc85", flex: 1, padding: 10 }}>
//         <TextInput
//           placeholder="enter your name"
//           value={email}
//           keyboardType="email-address"
//           onChangeText={(txt) => setEmail(txt)}
//           style={{
//             marginTop: 40,
//             borderColor: "green",
//             padding: 10,
//             borderRadius: 4,
//             borderWidth: 1,
//           }}
//         ></TextInput>
//         <Text style={{color:'red'}}>{emailErr}</Text>
//         <TextInput
//           placeholder="enter your name"
//           value={User.userName}
//           keyboardType="twitter"
//           onChangeText={(txt) => handelChange(txt, "userName")}
//           style={{
//             marginTop: 10,
//             borderColor: "red",
//             padding: 10,
//             borderRadius: 4,
//             borderWidth: 1,
//           }}
//         ></TextInput>
//         <TextInput
//           placeholder="enter your age"
//           value={User.age}
//           keyboardType="number-pad"
//           onChangeText={(txt) => handelChange(txt, "age")}
//           style={{
//             marginTop: 10,
//             borderColor: "red",
//             padding: 10,
//             borderRadius: 4,
//             borderWidth: 1,
//           }}
//         ></TextInput>
//       </View>
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#fff",
//     alignItems: "center",
//     justifyContent: "center",
//   },
// });
