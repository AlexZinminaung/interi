import chairImg from '../assets/products/elegant-dark-gray-fabric-chair.png'

// types
type Product = {
    id: number,
    name: string,
    type: string,
    rating: number,
    price: number,
    imgUrl: string
}

// chairs
const chairs: Array<Product> = [
  { id: 1, name: 'Chaira', type: 'chair', rating: 4, price: 299, imgUrl: chairImg },
  { id: 2, name: 'Chairon', type: 'chair', rating: 4, price: 349, imgUrl: chairImg },
  { id: 3, name: 'Chairix', type: 'chair', rating: 4, price: 399, imgUrl: chairImg },
  { id: 4, name: 'ChairaX', type: 'chair', rating: 4, price: 249, imgUrl: chairImg },
  { id: 5, name: 'Chairly', type: 'chair', rating: 4, price: 299, imgUrl: chairImg },
  { id: 6, name: 'Chairvo', type: 'chair', rating: 2, price: 259, imgUrl: chairImg },
  { id: 7, name: 'ChairaPro', type: 'chair', rating: 5, price: 269, imgUrl: chairImg },
  { id: 8, name: 'Chaira', type: 'chair', rating: 5, price: 279, imgUrl: chairImg },
  { id: 9, name: 'Chairsy', type: 'chair', rating: 4, price: 289, imgUrl: chairImg },
]

// beds
const beds: Array<Product> = [
  { id: 31, name: 'Bedra', type: 'bed', rating: 4, price: 499, imgUrl: chairImg },
  { id: 32, name: 'Bedon', type: 'bed', rating: 5, price: 649, imgUrl: chairImg },
  { id: 33, name: 'Bedix', type: 'bed', rating: 4, price: 599, imgUrl: chairImg },
  { id: 34, name: 'Bedlux', type: 'bed', rating: 5, price: 899, imgUrl: chairImg },
  { id: 35, name: 'Bedly', type: 'bed', rating: 3, price: 399, imgUrl: chairImg },
  { id: 36, name: 'Bedvo', type: 'bed', rating: 4, price: 459, imgUrl: chairImg },
  { id: 37, name: 'BedPro', type: 'bed', rating: 5, price: 799, imgUrl: chairImg },
  { id: 38, name: 'Bedora', type: 'bed', rating: 4, price: 529, imgUrl: chairImg },
  { id: 39, name: 'Bedsy', type: 'bed', rating: 4, price: 479, imgUrl: chairImg },
]

// sofas
const sofas: Array<Product> = [
  { id: 11, name: 'Sofara', type: 'sofa', rating: 4, price: 799, imgUrl: chairImg },
  { id: 12, name: 'Sofon', type: 'sofa', rating: 5, price: 999, imgUrl: chairImg },
  { id: 13, name: 'Sofix', type: 'sofa', rating: 4, price: 899, imgUrl: chairImg },
  { id: 14, name: 'Soflux', type: 'sofa', rating: 5, price: 1299, imgUrl: chairImg },
  { id: 15, name: 'Sofly', type: 'sofa', rating: 3, price: 699, imgUrl: chairImg },
  { id: 16, name: 'Sofvo', type: 'sofa', rating: 4, price: 749, imgUrl: chairImg },
  { id: 17, name: 'SofPro', type: 'sofa', rating: 5, price: 1199, imgUrl: chairImg },
  { id: 18, name: 'Sofora', type: 'sofa', rating: 4, price: 859, imgUrl: chairImg },
  { id: 19, name: 'Sofsy', type: 'sofa', rating: 4, price: 779, imgUrl: chairImg },
];

// lamps
const lamps: Array<Product> = [
  { id: 21, name: 'Lampra', type: 'lamp', rating: 4, price: 99, imgUrl: chairImg },
  { id: 22, name: 'Lampon', type: 'lamp', rating: 5, price: 149, imgUrl: chairImg },
  { id: 23, name: 'Lampix', type: 'lamp', rating: 4, price: 129, imgUrl: chairImg },
  { id: 24, name: 'Lamplux', type: 'lamp', rating: 5, price: 199, imgUrl: chairImg },
  { id: 25, name: 'Lamply', type: 'lamp', rating: 3, price: 89, imgUrl: chairImg },
  { id: 26, name: 'Lampvo', type: 'lamp', rating: 4, price: 109, imgUrl: chairImg },
  { id: 27, name: 'LampPro', type: 'lamp', rating: 5, price: 179, imgUrl: chairImg },
  { id: 28, name: 'Lampora', type: 'lamp', rating: 4, price: 139, imgUrl: chairImg },
  { id: 29, name: 'Lampsy', type: 'lamp', rating: 4, price: 119, imgUrl: chairImg },
];


export { chairs, beds, sofas, lamps}