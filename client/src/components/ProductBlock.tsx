import { IoStar } from "react-icons/io5";
import { IoAddCircleSharp } from "react-icons/io5";


type ProductBlockProps = {
    id: number,
    name: string,
    type: string,
    rating: number,
    price: number,
    imgUrl: string
}


const ProductBlock = ({id, name, type, rating, price, imgUrl} : ProductBlockProps ) => {

    return (
        <div key={id} className='product min-w-[calc(50%-4px)] md:min-w-[calc(25%-12px)] '>
            <div className='w-full overflow-hidden bg-white/20'>
                <img src={imgUrl}/>
            </div>

            <div className='flex flex-col sm:gap-2 sm:p-2 bg-white rounded-b-lg'>
                <span className=' text-gray-500 text-xs'>{type}</span> 
                <span className=' font-semibold text-sm'>{name}</span>
                <ul className='flex sm:gap-2'>
                    <li><span>{rating}</span></li>
                    <li><IoStar className=' size-2 sm:size-4'/></li>
                    <li><IoStar className=' size-2 sm:size-4'/></li>
                    <li><IoStar className=' size-2 sm:size-4'/></li>
                    <li><IoStar className=' size-2 sm:size-4'/></li>
                    <li><IoStar className=' size-2 sm:size-4'/></li>
                </ul>
                <div className='w-full flex justify-between items-center'>
                    <span className=' relative text-xs'><span className=' relative bottom-1'>$</span>{price}</span>
                    <button><IoAddCircleSharp className=' size-5 md:size-8 lg:size-10'/></button>
                </div>
            </div>
        </div>
    );
}


export default ProductBlock;