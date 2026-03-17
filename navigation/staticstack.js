import { View, Text } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import { createStaticNavigation } from '@react-navigation/native'
import HomeScreen from '../screens/home'
import UsersScreen from '../screens/users'
import AboutScreen from '../screens/about'

const myScreens=createStackNavigator({
    screens:{
     home:HomeScreen,
     users:UsersScreen,
     about:AboutScreen
    }
  })
  const Navigation=createStaticNavigation(myScreens)
const StaticStack = () => {
  return (
   <Navigation></Navigation>
  )
}

export default StaticStack