import { useWindowDimensions } from "react-native";
// const { width } = Dimensions.get("window")
const { width } = useWindowDimensions()
const baseWidth = 375

export const scale = (size: number): number => {
    return (width / baseWidth) * size
}

export const scaleRelativeToParent = (width: number, fontSize: number): number => {
    return width * fontSize
}