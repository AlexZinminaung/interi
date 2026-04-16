import { useRef } from 'react';

// importing gsap
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from "gsap/all";


// use gsap plugIn
gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger) 

const WhyChooseUs = () => {

    const container = useRef<HTMLElement | null>(null);

    useGSAP(() => {
        gsap.fromTo('.context', 
            { yPercent: 100, opacity: 0}, 
            {   yPercent: 0, opacity: 1.5, 
                scrollTrigger: {
                    trigger: container.current,
                    scrub: true,
                    start: "center 90%",
                    end: "center 50%",
                }, 
                duration: 2, ease: "power2.out", 
                stagger: { each: 0.2, from: 'start'}}
        )
    }, { scope: container})

    return (
        <section ref={container} id='why-us' className='h-screen flex flex-col justify-center items-center md:flex-row gap-4 py-25 px-4 sm:px-25 relative'>

            {/* clickable linke that jump to products section */}
            <a 
            className=' absolute right-1/2 translate-x-1/2 top-11/12 text-xs w-14 aspect-square
                        bg-gray-600 text-white backdrop-blur-2xl
                        flex justify-center items-center rounded-full
                      hover:bg-gray-700 animate-bounce'
            href='#products'
            >
                products
            </a>

            <div className='context flex-1 flex justify-center items-center'>
                <h1 className=' text-2xl font-bold'>Why Choosing Us?</h1>
            </div>
            <div className='context flex-1 flex flex-col gap-3'>
                <h1 className=' text-xl font-semibold'>Luxury facilities</h1>
                <p>The advantage of hiring a workspace with us is that givees you comfortable service and all-around facilitie.</p>
                <a className=' text-orange-400'>More Info -- </a>
            </div>
            <div className='context flex-1 flex flex-col gap-3'>
                <h1 className=' text-xl font-semibold'>Affordable Price</h1>
                <p>The advantage of hiring a workspace with us is that givees you comfortable service and all-around facilities.</p>
                <a className=' text-orange-400'>More Info -- </a>
            </div>

            <div className='context flex-1 flex flex-col gap-3'>
                <h1 className=' text-xl font-semibold'>Many Choices</h1>
                <p>We provide many unique work space choices so that you can choose the workspace to your liking.</p>
            <a className=' text-orange-400'>More Info -- </a>
            </div>
        </section>
    );
}

export default WhyChooseUs