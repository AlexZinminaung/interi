import elegrantImg from '../assets/products/elegant-dark-gray-fabric-chair.png'
import { IoStar } from "react-icons/io5";
import { IoAddCircleSharp } from "react-icons/io5";


type ProductBlockProps = {
    title: string;
}

const ProductBlock = ({title} : ProductBlockProps ) => {

    return (
        <div className=' min-w-[calc(25%-12px)] '>
            <div className='w-full overflow-hidden bg-white/20'>
                <img src={elegrantImg}/>
            </div>

            <div className='flex flex-col gap-2 p-2 bg-white rounded-b-lg'>
                <span className=' text-gray-500'>Chir</span> 
                <span className=' font-semibold'>{title}</span>
                <ul className='flex gap-2'>
                <li><IoStar/></li>
                <li><IoStar/></li>
                <li><IoStar/></li>
                <li><IoStar/></li>
                <li><IoStar/></li>
                </ul>
                <div className='w-full flex justify-between items-center'>
                    <span className=' relative'><span className=' relative bottom-1'>$</span> 392</span>
                    <button><IoAddCircleSharp className=' size-6 md:size-8 lg:size-10'/></button>
                </div>
            </div>
        </div>
    );
}


export default ProductBlock;