import { Ionicons } from '@expo/vector-icons'
import React, { useState } from 'react'
import { StyleSheet, TextInput, View } from 'react-native'
import { baseStyle } from '../constant/baseStyle'

const SearchBar = () => {
    const [searchWord, setsearchWord] = useState('')
    const handleSearch = () => {
        console.log(searchWord)
    }
    return (
        <View style={[baseStyle.flex, styles.inputContainer]}>
            <TextInput style={styles.input} onChangeText={setsearchWord} />
            <View style={[baseStyle.flex, styles.iconWrapper]} >
                <Ionicons style={styles.capture} name='menu' size={24} color='black' onPress={handleSearch} />
                <View style={styles.searchIcon}><Ionicons style={styles.tCenter} name='menu' size={24} color='white' /></View>
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    inputContainer: {
        width: '90%',
        // overflow: "hidden",
        borderRadius: 22,
        borderColor: 'black',
        borderWidth: 2,
        padding: 3,
        margin: 'auto',
        borderStyle: "solid",
        marginBottom: 17,
        backgroundColor: "white",
        marginTop: 22,

    },
    input: {
        width: '80%',
        borderRadius: 22,
        padding: 5,
        borderColor: "none"
    },
    tCenter: { textAlign: "center" },
    searchIcon: {
        borderRadius: 22,
        padding: 5,
        width: "50%",
        backgroundColor: "black",
        marginLeft: "auto"
    },
    capture: {
        width: "50%",
    },
    iconWrapper: {
        width: "20%",
        justifyContent: "space-between"
    }
})

export default SearchBar