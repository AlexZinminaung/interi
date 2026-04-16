// importing images
import heroBgImg from '../assets/spaceroom.jpg'

// importing icons
import { CiSearch } from "react-icons/ci";
import { IoIosCart } from "react-icons/io";

const Hero = () => {

    return (
        <section 
            style={{backgroundImage: `url(${heroBgImg})`}}
            className=' bg-center bg-cover min-h-screen relative'
        >
            {/* clickable linke that jump to why choosing us section */}
            <a 
            className=' absolute right-1/2 translate-x-1/2 top-11/12 text-xs w-14 aspect-square z-20
                        bg-white/40 text-gray-700 backdrop-blur-2xl
                        flex justify-center items-center rounded-full
                      hover:bg-white/60 animate-bounce'
            href='#why-us'
            >
                Why Us?
            </a>
            
            <nav className='flex justify-between items-center p-2 md:px-25'>
            
            {/* Logo */}
            <span className=' p-2 font-black text-2xl '>Interi</span>

            {/* Links */}
            <ul className='flex gap-6'>
                <li>Furniture</li>
                <li>Shop</li>
                <li>About Us</li>
                <li>Contact</li>
            </ul>

            {/* Add to card icon */}
            <span className='relative'>
                <span className='bg-white w-5 aspect-square rounded-full flex justify-center items-center text-xs absolute -top-3 -right-2'>0</span>
                <IoIosCart size={25}/>
            </span>
            
            </nav>

            {/* Hero binner */}
            <div className=' flex flex-col gap-6 justify-center items-center p-4 md:p-6'>
            <h1 className=' text-4xl md:text-6xl text-center leading-20 font-bold'>Make Your Interior More <br/> Minimalistic & Modern</h1>
            <p>Turn your room with interi into a lot more minimalist</p>


            {/* Search box */}
            <form className='flex border rounded-2xl border-white/20 bg-white/20 backdrop-blur-2xl p-1'>
                <input type='text' className=' outline-0 pl-1'/>
                <div className='p-1 aspect-square rounded-full bg-green-500'>
                <CiSearch size={20}/>
                </div>
            </form>
            </div>

            {/* Fog */}
            <div className='w-full h-28 absolute bottom-0 bg-linear-to-b from-transparent to-white'></div>
        </section>
    );
}



export default Hero;