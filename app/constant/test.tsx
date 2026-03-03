// import { useState } from "react";
// import { ActivityIndicator, Button, FlatList, Image, ImageBackground, Platform, Pressable, ScrollView, SectionList, StyleSheet, Text, TextInput, TouchableHighlight, TouchableOpacity, View } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// export default function Index() {
//     let userData = [
//         { key: 'Devin' },
//         { key: 'Dan' },
//         { key: 'Dominic' },
//         { key: 'Jackson' },
//         { key: 'James' },
//         { key: 'Joel' },
//         { key: 'John' },
//         { key: 'Jillian' },
//         { key: 'Jimmy' },
//         { key: 'Julie' },
//     ]
//     let sectionData = [
//         { title: 'D', data: ['Devin', 'Dan', 'Dominic'] },
//         {
//             title: 'J',
//             data: [
//                 'Jackson',
//                 'James',
//                 'Jillian',
//                 'Jimmy',
//                 'Joel',
//                 'John',
//                 'Julie',
//             ],
//         },
//     ]
//     const [isEnabled, setIsEnabled] = useState(false);
//     const toggleSwitch = () => setIsEnabled(previousState => !previousState);
//     const [modalVisible, setModalVisible] = useState(false);
//     return (
//         <ScrollView >
//             <SafeAreaView
//                 style={{
//                     flex: 1,
//                     flexDirection: "column",
//                     // alignItems: 'flex-end',
//                     justifyContent: "center"
//                 }}
//             >
//                 <ImageBackground style={{ width: '100%', height: '100%' }} resizeMode="cover" source={require('@/assets/images/android-icon-monochrome.png')} >
//                     <ActivityIndicator size="large" color="purple" />
//                     <TextInput placeholder="enter your text here" autoFocus style={{ padding: 2, margin: 22, borderColor: "grey", borderWidth: 2, width: '30%' }} />
//                     <TouchableOpacity>
//                         <Image source={require('@/assets/images/splash-icon.png')} style={{ width: 400, height: 400 }} />
//                     </TouchableOpacity>
//                     <Image source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} style={{ width: 150, height: 150 }} />
//                     <Button
//                         onPress={() => alert('button pressed')}
//                         title="Learn More"
//                         color="#841584"
//                     />
//                     <Pressable onPress={() => alert('Pressable pressed')}>
//                         <Text>I'm pressable!</Text>
//                     </Pressable>
//                     <View>
//                         <FlatList
//                             data={userData}
//                             renderItem={({ item }) => <View>
//                                 <Text >users</Text>
//                                 <Text >{item.key}</Text>
//                             </View>}
//                         />
//                     </View>
//                     <View>
//                         <SectionList
//                             style={{ margin: 22 }}
//                             sections={sectionData}
//                             renderItem={({ item }) => <Text >{item}</Text>}
//                             renderSectionHeader={({ section }) => (
//                                 <Text >{section.title}</Text>
//                             )}
//                             keyExtractor={item => `basicListEntry-${item}`}
//                         />
//                     </View>
//                     <TouchableHighlight
//                         onPress={() => console.log('Pressed')}
//                         underlayColor="lightblue"
//                         style={styles.button}
//                     >
//                         <Text>Touch Here</Text>
//                     </TouchableHighlight>
//                     <TouchableHighlight onPress={() => console.log('Pressed')} activeOpacity={0.8} style={{ margin: 22, backgroundColor: "green", padding: 10, width: "auto" }} underlayColor="grey">
//                         <Text >Click me</Text>
//                     </TouchableHighlight>
//                 </ImageBackground>
//             </SafeAreaView>
//         </ScrollView>
//     );
// }
// const styles = StyleSheet.create({
//     // link: { marginTop: 8, fontWeight: 'bold' }
//     text: {
//         width: '50%',
//         backgroundColor: Platform.OS === "web" ? 'green' : 'lightyellow'
//     },
//     button: {
//         alignItems: 'center',
//         backgroundColor: '#DDDDDD',
//         padding: 10,
//         // borderRadius: 20,
//         elevation: 2,
//     },
//     centeredView: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//     },
//     modalView: {
//         margin: 20,
//         backgroundColor: 'white',
//         // borderRadius: 20,
//         padding: 35,
//         alignItems: 'center',
//         shadowColor: '#000',
//         shadowOffset: {
//             width: 0,
//             height: 2,
//         },
//         shadowOpacity: 0.25,
//         shadowRadius: 4,
//         elevation: 5,
//     },
//     buttonOpen: {
//         backgroundColor: '#F194FF',
//     },
//     buttonClose: {
//         backgroundColor: '#2196F3',
//     },
//     textStyle: {
//         color: 'white',
//         fontWeight: 'bold',
//         textAlign: 'center',
//     },
//     modalText: {
//         marginBottom: 15,
//         textAlign: 'center',
//     },
// })


// import { Images } from "@/app/constant/images";
// import { lightningDeals } from "@/app/constant/lightningDeals";
// import React from "react";
// import {
//     FlatList,
//     Image,
//     Pressable,
//     StyleSheet,
//     Text,
//     View,
//     useWindowDimensions,
// } from "react-native";

// const Card = () => {
//     const { width: SCREEN_WIDTH } = useWindowDimensions();

//     // Responsive columns
//     const numColumns = SCREEN_WIDTH < 768 ? 2 : 3;
//     const CARD_MARGIN = 8; // horizontal margin
//     const CARD_WIDTH = (SCREEN_WIDTH - CARD_MARGIN * 2 * numColumns) / numColumns;

//     return (
//         <View style={{ flex: 1 }}>
//             <FlatList
//                 key={`columns-${numColumns}`} // forces re-render on column change
//                 data={lightningDeals}
//                 numColumns={numColumns}
//                 keyExtractor={(item) => item.id.toString()}
//                 showsVerticalScrollIndicator={false}
//                 contentContainerStyle={{ padding: CARD_MARGIN }}
//                 columnWrapperStyle={{ justifyContent: "space-between" }}
//                 renderItem={({ item }) => (
//                     <View style={[styles.card, { width: CARD_WIDTH, marginBottom: 16 }]}>
//                         <Image
//                             source={Images[item.img]}
//                             style={styles.ProductImg}
//                             resizeMode="stretch"
//                         />

//                         <View style={styles.cardTextContainer}>
//                             <View>
//                                 <Text style={styles.price}>&#8358;{item.newPrice}</Text>
//                                 <Text style={styles.noSold}>{item.amountSold} sold</Text>
//                             </View>

//                             <Pressable onPress={() => console.log("Pressed")}>
//                                 <Text style={styles.options}>options</Text>
//                             </Pressable>
//                         </View>
//                     </View>
//                 )}
//             />
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     card: {
//         borderRadius: 8,
//         backgroundColor: "#fff",
//         overflow: "hidden",
//     },
//     ProductImg: {
//         width: "100%",
//         height: 190,
//         marginBottom: 7,
//     },
//     cardTextContainer: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         paddingVertical: 7,
//         paddingHorizontal: 2,
//     },
//     price: {
//         fontSize: 12,
//         fontWeight: "bold",
//         color: "orange",
//     },
//     noSold: {
//         fontSize: 12,
//         color: "gray",
//     },
//     options: {
//         fontSize: 12,
//         borderRadius: 22,
//         borderColor: "black",
//         borderWidth: 1,
//         paddingHorizontal: 6,
//         paddingVertical: 2,
//     },
// });


// export default Card;

import { Images } from "@/app/constant/images";
import { lightningDeals } from "@/app/constant/lightningDeals";
import React from "react";
import {
    FlatList,
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
    useWindowDimensions,
} from "react-native";

const Card = () => {
    const { width: SCREEN_WIDTH } = useWindowDimensions();

    // Responsive columns
    const numColumns = SCREEN_WIDTH < 768 ? 2 : 3;
    const CARD_MARGIN = 8; // horizontal margin
    const CARD_WIDTH = (SCREEN_WIDTH - CARD_MARGIN * 2 * numColumns) / numColumns;

    return (
        <View style={{ flex: 1 }}>
            <FlatList
                key={`columns-${numColumns}`} // forces re-render on column change
                data={lightningDeals}
                numColumns={numColumns}
                keyExtractor={(item) => item.id.toString()}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ padding: CARD_MARGIN }}
                columnWrapperStyle={{ justifyContent: "space-between" }}
                renderItem={({ item }) => (
                    <View style={[styles.card, { width: CARD_WIDTH, marginBottom: 16 }]}>
                        <Image
                            source={Images[item.img]}
                            style={styles.ProductImg}
                            resizeMode="stretch"
                        />

                        <View style={styles.cardTextContainer}>
                            <View>
                                <Text style={styles.price}>&#8358;{item.newPrice}</Text>
                                <Text style={styles.noSold}>{item.amountSold} sold</Text>
                            </View>

                            <Pressable onPress={() => console.log("Pressed")}>
                                <Text style={styles.options}>options</Text>
                            </Pressable>
                        </View>
                    </View>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        borderRadius: 8,
        backgroundColor: "#fff",
        overflow: "hidden",
    },
    ProductImg: {
        width: "100%",
        height: 190,
        marginBottom: 7,
    },
    cardTextContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingVertical: 7,
        paddingHorizontal: 2,
    },
    price: {
        fontSize: 12,
        fontWeight: "bold",
        color: "orange",
    },
    noSold: {
        fontSize: 12,
        color: "gray",
    },
    options: {
        fontSize: 12,
        borderRadius: 22,
        borderColor: "black",
        borderWidth: 1,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
});


export default Card;

