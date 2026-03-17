import { View, Text } from 'react-native'
import React from 'react'
import { useRoute } from '@react-navigation/native'

const UserDetailsScreen = () => {
    const {params}=useRoute()
    // console.error(params)
  return (
    <View>
      <Text style={{ fontSize: 20, marginHorizontal: 10 }}>{params.firstName} {params.lastName}</Text>
    </View>
  )
}

export default UserDetailsScreen