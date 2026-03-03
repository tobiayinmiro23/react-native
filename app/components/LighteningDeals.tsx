import { baseStyle } from "@/app/constant/baseStyle"
import { Images } from "@/app/constant/images"
import { lightningDeals } from "@/app/constant/lightningDeals"
import { scaleRelativeToParent } from "@/app/utils/scale"
import { Ionicons } from '@expo/vector-icons'
import React, { useState } from 'react'
import { FlatList, Image, StyleSheet, Text, View } from 'react-native'
const LighteningDeals = () => {
    const [cardWidth, setcardWidth] = useState(1)
    const fontSize = StyleSheet.create({
        price: { fontSize: Math.max(scaleRelativeToParent(cardWidth, 0.095), 12) },
        sold: { fontSize: Math.max(scaleRelativeToParent(cardWidth, 0.073), 12) },
    })
    return (
        <View>
            <View style={[baseStyle.flex, styles.headingContainer]}>
                <View style={baseStyle.flex}>
                    <Ionicons name='menu' size={24} color='black' />
                    <Text style={styles.bold}>Lightening deals</Text>
                    <Ionicons name='menu' size={24} color='black' />
                </View>
                <View><Text>Limited time offer </Text></View>
            </View>
            <FlatList
                contentContainerStyle={[baseStyle.flex, styles.CardFlatList]}
                // key={true}
                horizontal
                showsHorizontalScrollIndicator={false}
                data={lightningDeals}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) =>
                    <View style={styles.card} onLayout={(e) => setcardWidth(e.nativeEvent.layout.width)}>
                        <Image source={Images[item.img]} style={styles.ProductImg} resizeMode="stretch" />
                        <View style={baseStyle.flex}>
                            <View style={[baseStyle.flex, styles.cardText]}>
                                <Text style={[styles.price, fontSize.price]}>&#8358;{item.newPrice}</Text>
                                <Text style={[styles.noSold, fontSize.sold]}>{item.amountSold} sold</Text>
                            </View>
                        </View>
                    </View>}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    headingContainer: {
        justifyContent: "space-between",
        marginBottom: 7
    },
    ProductImg: {
        height: 160,
        marginBottom: 7,
        width: "100%",
    },
    CardFlatList: {
        justifyContent: "space-evenly",
        marginHorizontal: 7,
    },
    bold: { fontWeight: "bold" },
    card: {
        width: 150,
        margin: 5,
        marginBottom: 18
    },
    cardText: {
        justifyContent: "space-evenly"
    },
    price: {
        fontWeight: "bold",
        color: "orange"
    },
    noSold: {
        color: 'gray'
    },
})
export default LighteningDeals