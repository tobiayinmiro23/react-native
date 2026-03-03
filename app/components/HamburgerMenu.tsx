import React from 'react'
import { Text, View } from 'react-native'
type menu = {
    setmenuVisible: (b: boolean) => void
}
const HamburgerMenu = ({ setmenuVisible }: menu) => {
    return (
        <View style={{ width: "100%", flex: 1, height: 600, left: 0, top: 0, backgroundColor: "red", zIndex: 1, position: "absolute" }}>
            {/* HamburgerMenu */}
            <Text onPress={() => setmenuVisible(false)}>
                setmenuVisible
            </Text>
        </View>
    )
}

export default HamburgerMenu