import { productData } from '@/app/constant/headerProductSections'
import { router } from 'expo-router'
import React, { useRef, useState } from 'react'
import { FlatList, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Card from '../components/Card'
import HamburgerMenu from '../components/HamburgerMenu'
import LighteningDeals from '../components/LighteningDeals'
import SearchBar from '../components/SearchBar'
import { baseStyle } from '../constant/baseStyle'
const index = () => {
    const [currentFocus, setcurrentFocus] = useState('All')
    const categoriesRef = useRef<Record<string, Text | null>>({})
    const [menuVisible, setmenuVisible] = useState(false)

    const addStyle = (id: any) => {
        console.log(categoriesRef)
        console.log(categoriesRef.current)

        // reset prev style
        Object.values(categoriesRef.current).forEach(item => {
            item?.setNativeProps({
                style: { backgroundColour: "red", }
            })
        })
        categoriesRef.current[id]?.setNativeProps({
            styles: {
                backgroundColour: "red"
            }
        })
    }

    return (
        <SafeAreaView style={styles.index}>
            <KeyboardAvoidingView behavior={Platform.OS == "ios" ? "padding" : "height"} style={baseStyle.flexLayout} >
                {/* <ScrollView style={baseStyle.flexLayout} stickyHeaderIndices={[0]} showsVerticalScrollIndicator={false}> */}
                <View style={styles.stickyBg}>
                    <SearchBar />
                    <Text onPress={() => setmenuVisible(true)}>
                        setmenuVisible
                    </Text>
                    <Pressable onPress={() => router.push({
                        pathname: '/screens/[id]',
                        params: { id: 'testing' }
                    })}>
                        dynamic
                    </Pressable>
                    {/* <Link href='/screens/one'>one</Link>
                    <Link href='/screens/two'>two</Link> */}
                    {menuVisible && <HamburgerMenu setmenuVisible={setmenuVisible} />}
                    <FlatList
                        contentContainerStyle={styles.headerProductSectionFlatList}
                        data={productData}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={({ item, index }) =>
                            <View style={styles.headerProductSections} >
                                {/* <Text ref={ref => {
                                    if (ref) {
                                        categoriesRef.current[item.id] = ref
                                    }
                                }} style={currentFocus === item.name ? styles.focused : styles.notfocused} onPress={() => addStyle(item.id)} >{item.name}</Text> */}
                                <Text style={currentFocus === item.name ? styles.focused : styles.notfocused} onPress={() => setcurrentFocus(item.name)} >{item.name}</Text>
                            </View>}
                    />
                    <LighteningDeals />
                </View>
                <Card />
                {/* </ScrollView> */}
            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

export default index
const styles = StyleSheet.create({
    notfocused: {
        borderColor: 'black',
        paddingBottom: 3,
        borderStyle: "solid",
    },
    focused: {
        borderBottomWidth: 5,
    },
    index: {
        width: "98%",
        margin: "auto",
        backgroundColor: "white",
        flex: 1
    },
    stickyBg: {
        backgroundColor: "white"
    },
    headerProductSections: {
        marginRight: 20,
    },
    headerProductSectionFlatList: {
        width: "97%",
        margin: "auto",
        marginBottom: 11
    },


})