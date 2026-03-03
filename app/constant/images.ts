import { ImageSourcePropType } from "react-native"
export let Images = {
    img1: require('@/assets/skydome images/paolo-giubilato-ZwKCWVFdrcs-unsplash.jpg'),
    img2: require('@/assets/skydome images/c12-laptop-img2.jpeg'),
    img3: require('@/assets/skydome images/c3-shoe-img.png'),
    img4: require('@/assets/skydome images/c14-shoe-img.png'),
    img5: require('@/assets/skydome images/c11-shoe-img.jpeg'),
    img6: require('@/assets/skydome images/c20-earbuds-img.jpeg'),
    img7: require('@/assets/skydome images/c21-gascooker-img.png'),
    img8: require('@/assets/skydome images/c24-mattress-img.png'),
    img9: require('@/assets/skydome images/c24-shoe-img.png'),
} satisfies Record<string, ImageSourcePropType>

export type ImagesKey = keyof typeof Images