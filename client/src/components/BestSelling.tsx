import { useState, useRef, useEffect } from 'react';
import ProductBlock from './ProductBlock';


// importing gsap
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from "gsap/all";

// importing icons
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";


// import data form api
import { chairs, beds, sofas, lamps } from '../database/db';

// use gsap plugIn
gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger) 


// types
type Product = {
    id: number,
    name: string,
    type: string,
    rating: number,
    price: number,
    imgUrl: string
}


const BestSelling = () => {

    const [index, setIndex] = useState<number>(0); // this index is to track desktop view
    const [option, setOption] = useState<string>("chair")
    const [products, setProducts] = useState<Product[]>([])
    // using gsap
    const container = useRef<HTMLDivElement | null>(null);

    useGSAP(() => {
        if (products.length == 0) return;

        gsap.fromTo('.product', 
            { opacity: 0, yPercent: -10}, 
            { opacity: 1, yPercent: 0,
                scrollTrigger: {
                    trigger: container.current,
                }, 
                stagger: { each: 0.1, from: 'start'}}
        )
    }, {dependencies: [products, option], scope: container})

    // fetching data using useEffect
    const fetchProducts: () => void = async () => {
        
        const response = [ ...chairs, ...beds, ...sofas, ...lamps];
        console.log(response);
        setProducts(response);
    }

    useEffect(() => {
        fetchProducts();
    }, [])


    // state functions

    const handleClickNext: () => void = () => {

        // prevent index error
        if (index <= 5)
        {
            setIndex( prev => prev + 1);
        }

    }

    const handleClickPrev: () => void = () => {

        // prevent index error
        if (index > 0)
        {
            setIndex( prev => prev - 1);
        }
    }

    const handleClickOption: (newOption: string) => void = (newOption) => {
        setOption(newOption);
    }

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

            <h1 className=' text-3xl font-bold text-center'>Best Selling Product</h1>
            <div className='w-full flex flex-col gap-4 justify-center items-center relative'>
            
                {/* Product types option button */}
                <ul className='flex gap-4 text-xs sm:text-lg rounded-full bg-black/10 w-fit p-1 text-gray-400'>
                    <li>
                        <button 
                            onClick={() => {handleClickOption('chair')}} 
                            className={`p-1 sm:p-2 rounded-full ${option == 'chair' && 'bg-white'}`}>
                                Chair
                        </button>
                    </li>

                    <li>
                        <button 
                            onClick={() => {handleClickOption('bed')}} 
                            className={`p-1 sm:p-2 rounded-full ${option == 'bed' && 'bg-white'}`}>
                                Beds
                        </button>
                    </li>

                    <li>
                        <button 
                            onClick={() => {handleClickOption('sofa')}} 
                            className={`p-1 sm:p-2 rounded-full ${option == 'sofa' && 'bg-white'}`}>
                                Sofa
                        </button>
                    </li>

                    <li>
                        <button 
                            onClick={() => {handleClickOption('lamp')}} 
                            className={`p-1 sm:p-2 rounded-full ${option == 'lamp' && 'bg-white'}`}>
                                Lamp
                        </button>
                    </li>
                </ul>

                <button 
                    className=' absolute top-1/2 left-0 sm:left-5 -translate-y-1/2 bg-white p-2 rounded-full z-20'
                    onClick={handleClickPrev}
                >
                    <FaArrowLeft/>
                </button>
                <button 
                    className=' absolute top-1/2 right-0 sm:right-5 -translate-y-1/2 bg-white p-2 rounded-full z-20'
                    onClick={handleClickNext}
                >
                    <FaArrowRight/>
                </button>

                
                <div ref={container} className=' w-[90%] overflow-x-hidden'>
                    {/* Products slider viewport  for desktop*/}
                    <div className='hidden md:flex gap-3 transition-all duration-300' style={{ transform: `translateX(-${index * 25}%)` }}>   
                        {
                            products
                            .filter( product => product.type === option)
                            .map( product => {
                                return (
                                    <ProductBlock 
                                        key={product.type + product.id}
                                        id={product.id} 
                                        name={product.name} 
                                        type={product.type} 
                                        rating={product.rating} 
                                        price={product.price} 
                                        imgUrl={product.imgUrl}/>

                                )})
                        }
                    </div>
                    {/* Products slider viewport  for desktop*/}
                    <div className='flex md:hidden gap-1 transition-all duration-300' style={{ transform: `translateX(-${index * 50}%)` }}>
                        {
                            products
                            .filter( product => product.type === option)
                            .map( product => {
                                return (
                                    <ProductBlock 
                                        key={product.type + product.id}
                                        id={product.id} 
                                        name={product.name} 
                                        type={product.type} 
                                        rating={product.rating} 
                                        price={product.price} 
                                        imgUrl={product.imgUrl}/>

                                )})
                        }   
                    </div>
                </div>

                <a className=' text-orange-400 p-5'>View all ---</a>

                
            </div>
        </section>
    );
}


export default BestSelling;