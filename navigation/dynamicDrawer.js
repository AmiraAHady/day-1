import { View, Text } from 'react-native'
import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer'
import HomeScreen from '../screens/home'
import AboutScreen from '../screens/about'
import UsersScreen from '../screens/users'

const Drawer=createDrawerNavigator()

const DynamicDrawer = () => {
  return (
   <Drawer.Navigator>
     <Drawer.Screen name='home' component={HomeScreen}></Drawer.Screen>
     <Drawer.Screen name='about' component={AboutScreen}></Drawer.Screen>
     <Drawer.Screen name='users' component={UsersScreen}></Drawer.Screen>
   </Drawer.Navigator>
  )
}

export default DynamicDrawer