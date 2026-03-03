import { youOptions, youSection } from '@/app/constant/you'
import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Card from '../components/Card'
import { baseStyle } from '../constant/baseStyle'
const you = () => {
    return (
        <SafeAreaView style={baseStyle.flexLayout}>
            {/* <View style={styles.wrapper} stickyHeaderIndices={[0]}> */}
            <View>
                <View style={[baseStyle.flex, styles.headingContainer]}>
                    <Text style={styles.name}>Tobi Ayinmiro</Text>
                    <View style={baseStyle.flex}>
                        <Ionicons name='menu' size={24} color='black' style={styles.mr} />
                        <Ionicons name='menu' size={24} color='black' />
                    </View>
                </View>
            </View>
            <View style={[baseStyle.flex, styles.userInfoContainer]}>
                <View >
                    <Text style={styles.tCenter}>&#8358;0</Text>
                    <Text style={styles.tCenter}>Credit Balance</Text>
                </View>
                <Text style={styles.sep}></Text>
                <View >
                    <Text style={styles.tCenter}>2</Text>
                    <Text style={styles.tCenter}>Coupons & offers</Text>
                </View>
            </View>
            <View>
                {youSection.map(({ icon, id, name, noOfReviiews }) => {
                    return <View key={id}>
                        <View style={[baseStyle.flex, styles.youSectionheadingContainer]}>
                            <View style={baseStyle.flex}>
                                <View style={styles.mr}>{icon}</View>
                                <Text style={styles.sectionName}>{name} </Text>
                            </View>
                            <View style={baseStyle.flex}>
                                {noOfReviiews && <Text style={styles.mr}>{noOfReviiews}</Text>}
                                <Ionicons name='menu' size={24} color='black' style={styles.mr} />
                            </View>
                        </View>
                    </View>
                })}
            </View>
            <View style={[baseStyle.flex, styles.youOptions]}>
                {youOptions.map(item => {
                    return <View key={item.id}>
                        <Text style={styles.tCenter}>{item.icon}</Text>
                        <Text style={styles.tCenter}>{item.name}</Text>
                    </View>
                })}
            </View>
            <Card />
        </SafeAreaView>
    )
}

export default you
const styles = StyleSheet.create({
    mr: { marginRight: 9 },
    headingContainer: {
        justifyContent: "space-between",
        marginBottom: 12,
        backgroundColor: "white",
        paddingTop: 7,
    },
    name: {
        fontWeight: "bold",
        fontSize: 20,
        marginBottom: 19
    },
    sectionName: {
        fontWeight: "bold",
        fontSize: 15
    },
    userInfoContainer: {
        justifyContent: "space-evenly",
        fontWeight: "bold",
        marginBottom: 14
    },
    sep: {
        borderColor: 'black',
        borderWidth: 1,
        width: 1,
        height: 29,
        borderStyle: "solid",
    },
    tCenter: {
        textAlign: "center",
        fontWeight: "bold"
    },
    youSectionheadingContainer: {
        justifyContent: "space-between",
        marginBottom: 10,
        borderColor: 'black',
        borderBottomWidth: 1,
        borderStyle: "solid",
        padding: 10
    },
    youOptions: {
        justifyContent: "space-evenly",
        marginTop: 12,
        marginBottom: 23
    },
})