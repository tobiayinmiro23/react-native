import { useLocalSearchParams } from 'expo-router'
import React from 'react'
import { View } from 'react-native'

const dynamic = () => {
    const { id } = useLocalSearchParams()
    console.log(id)
    return (
        <View>[id]:{id}</View>
    )
}

export default dynamic