import { useLocalSearchParams } from 'expo-router'
import React from 'react'
import { View } from 'react-native'

const dynamic = () => {
    const { id } = useLocalSearchParams()
    return (
        <View>[id]:{id}</View>
    )
}

export default dynamic