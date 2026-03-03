import React, { useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { baseStyle } from "../constant/baseStyle";
import { Images } from '../constant/images';
import { lightningDeals } from '../constant/lightningDeals';
import { WIDTH, numColumn } from "../utils/cardWidth";

const Card = () => {
    // const { width } = useWindowDimensions()
    const [cardWidth, setcardWidth] = useState(1)
    const fontSize = StyleSheet.create({
        price: { fontSize: 12 },
        // price: { fontSize: Math.max(scaleRelativeToParent(cardWidth, 0.009), 12) },
        // price: { fontSize: scaleRelativeToParent(cardWidth, 0.09) },
        sold: { fontSize: 12 },
        // sold: { fontSize: Math.max(scaleRelativeToParent(cardWidth, 0.063), 12) },
        // sold: { fontSize: scaleRelativeToParent(cardWidth, 0.063) },
        options: { fontSize: 12 }
        // options: { fontSize: Math.max(scaleRelativeToParent(cardWidth, 0.067), 12) }
        // options: { fontSize: scaleRelativeToParent(cardWidth, 0.067) }
    })
    // const handleLayout = useCallback(
    //     (e: any) => {
    //         console.log(e)
    //         setcardWidth(e.nativeEvent.layout.width)
    //     },
    //     [width],
    // )


    return (
        <View style={{ flex: 1 }}>
            <FlatList
                contentContainerStyle={[styles.CardFlatList]}
                numColumns={numColumn}
                columnWrapperStyle={{ justifyContent: "space-between" }}
                key={`columns-${numColumn}`}
                data={lightningDeals}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) =>
                    // <View style={styles.card} onLayout={(e) => handleLayout(e)}>
                    <View style={styles.card}>
                        <Image source={Images[item.img]} style={styles.ProductImg} resizeMode="stretch" />
                        <View style={[baseStyle.flex, styles.cardTextContainer]}>
                            <View style={baseStyle.flex}>
                                <Text style={[styles.price, fontSize.price]}>&#8358;{item.newPrice}</Text>
                                <Text style={[styles.noSold, fontSize.sold]}>{item.amountSold} sold</Text>
                            </View>
                            <Pressable onPress={() => console.log('Pressed')} >
                                <Text style={[styles.options, fontSize.options]}>options</Text>
                            </Pressable>
                        </View>
                    </View>}
            />
        </View>
    )
}
const styles = StyleSheet.create({
    columnWrapper: {
        justifyContent: "space-between",
    },

    ProductImg: {
        height: 190,
        marginBottom: 7,
        width: "100%",
    },
    CardFlatList: {
        padding: 8,
        justifyContent: "space-evenly",
        marginBottom: 7,
    },
    card: {
        overflow: "hidden",

        // flex: 1,
        width: WIDTH,
        // margin: 5,
        marginBottom: 18
    },
    cardTextContainer: {
        justifyContent: "space-between",
        paddingVertical: 7,
        paddingHorizontal: 2
    },
    price: {
        fontWeight: "bold",
        marginRight: 6,
        color: "orange",
    },

    noSold: {
        color: 'gray'
    },
    options: {
        borderRadius: 22,
        borderColor: 'black',
        borderWidth: 1,
        paddingHorizontal: 4,
        paddingVertical: 1,
        borderStyle: "solid",
    }
})

export default Card


