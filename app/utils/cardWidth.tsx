import { useWindowDimensions } from "react-native";

const { width } = useWindowDimensions()
export const numColumn = width >= 875 ? 3 : 2
const CARD_MARGIN = 8
// export const WIDTH = numColumn === 2 ? width / 2 - 30 : width / 3 - 30
// export const WIDTH = width / numColumn - CARD_MARGIN * 2;
export const WIDTH = (width - CARD_MARGIN * 2 * numColumn) / numColumn;
