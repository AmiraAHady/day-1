import { View, Text } from 'react-native'
import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import HomeScreen from '../screens/home'
import AboutScreen from '../screens/about'
import UsersScreen from '../screens/users'
import CameraScreen from '../screens/camerascreen'
const Tap=createMaterialTopTabNavigator()
const DynamicToptabs = () => {
  return (
   <Tap.Navigator>
    <Tap.Screen name='home' component={HomeScreen}></Tap.Screen>
    <Tap.Screen name='about' component={AboutScreen}></Tap.Screen>
    {/* <Tap.Screen name='Camera' component={CameraScreen}></Tap.Screen> */}
    <Tap.Screen name='users' component={UsersScreen}></Tap.Screen>
   </Tap.Navigator>
  )
}

export default DynamicToptabs