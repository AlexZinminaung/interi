import ProductBlock from './ProductBlock';


// importing icons
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";

const BestSelling = () => {

    return (
        <section id="products" className='flex flex-col gap-4 py-50 items-center min-h-screen justify-center bg-gray-100 relative'>
            {/* clickable linke that jump to more about section */}
            <a 
            className=' absolute right-1/2 translate-x-1/2 top-10/12 text-xs w-14 aspect-square
                        bg-gray-600 text-white backdrop-blur-2xl
                        flex justify-center items-center rounded-full
                      hover:bg-gray-700 animate-bounce'
            href='#about'
            >
                about
            </a>

            <h1 className=' text-3xl font-bold'>Best Selling Product</h1>
            <div className='w-full flex flex-col gap-4 justify-center items-center relative'>
            
                {/* Product types option button */}
                <ul className='flex gap-4 rounded-full bg-black/10 w-fit p-1 text-gray-400'>
                    <li className='p-2 rounded-full bg-white'>Chair</li>
                    <li className='p-2 rounded-full'>Beds</li>
                    <li className='p-2 rounded-full'>Sofa</li>
                    <li className='p-2 rounded-full'>Lamp</li>
                </ul>

                <button className=' absolute top-1/2 left-5 -translate-y-1/2 bg-white p-2 rounded-full'>
                    <FaArrowLeft/>
                </button>
                <button className=' absolute top-1/2 right-5 -translate-y-1/2 bg-white p-2 rounded-full'>
                    <FaArrowRight/>
                </button>

                <div className=' w-[90%] overflow-x-hidden'>
                    {/* Products slider viewport */}
                    <div className='flex gap-3' style={{ transform: `translateX(-${0 * 25}%)` }}>

                    <ProductBlock title={"Item 1"}/>    
                    <ProductBlock title={"Item 2"}/>  
                    <ProductBlock title={"Item 3"}/>   
                    <ProductBlock title={"Item 4"}/>   
                    <ProductBlock title={"Item 5"}/>   
                    <ProductBlock title={"Item 6"}/>   
                    <ProductBlock title={"Item 7"}/>    
                    </div>
                </div>

                <a className=' text-orange-400 p-5'>View all ---</a>

                
            </div>
        </section>
    );
}


export default BestSelling;