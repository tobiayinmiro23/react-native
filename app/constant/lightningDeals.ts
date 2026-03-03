import { ImagesKey } from "@/app/constant/images"

type images = {
    id: number,
    img: ImagesKey,
    newPrice: string,
    oldPrice: string,
    amountSold: string
}
export let lightningDeals: images[] = [
    {
        id: 1,
        img: "img1",
        newPrice: '294,000',
        oldPrice: '555,000',
        amountSold: "22"
    },
    {
        id: 2,
        img: "img2",
        newPrice: '194,000',
        oldPrice: '345,000',
        amountSold: " 33"
    },
    {
        id: 3,
        img: "img3",
        newPrice: '10,000',
        oldPrice: '25,000',
        amountSold: "2"
    },
    {
        id: 4,
        img: "img4",
        newPrice: '11,000',
        oldPrice: '27,000',
        amountSold: "14"
    },
    {
        id: 5,
        img: "img5",
        newPrice: '20,000',
        oldPrice: '29,000',
        amountSold: "6"
    },
    {
        id: 6,
        img: "img6",
        newPrice: '4,000',
        oldPrice: '8,000',
        amountSold: "8"
    },
    {
        id: 7,
        img: "img7",
        newPrice: '41,000',
        oldPrice: '95,000',
        amountSold: "3"
    },
    {
        id: 8,
        img: "img8",
        newPrice: '40,000',
        oldPrice: '92,000',
        amountSold: "17"
    },
    {
        id: 9,
        img: "img9",
        newPrice: '11,000',
        oldPrice: '50,000',
        amountSold: "5"
    },
]