
// importing images
import retroImg from '../assets/retro-living-room-interior-design.jpg'
import ex1Img from '../assets/experience1.jpg';
import ex2Img from '../assets/experience2.jpg';
import ex3Img from '../assets/experience3.jpg';

const MoreAbout = () => {

    return (
        <section id="about">
            <div className='flex py-50 flex-col md:flex-row'>
                <div className=' overflow-hidden w-full pr-5 lg:pr-20 flex-1'>
                    <img className='rounded-tr-xl rounded-br-xl' src={retroImg}/>
                </div>
                <div className=' flex flex-col justify-start items-start gap-5 lg:gap-10 p-5 lg:pr-[10%] flex-1'>
                    <span className=' text-orange-300'>EXPERIENCES</span>
                    <h1 className='  text-3xl'>We Provide You The Best Experience</h1>
                    <p>You don't have to worry about the result because all of these interiors are made by people 
                    who are professionals in their fields with an elegant and lucurious style and with premium quality materials</p>
                    <a>More info---</a>
                </div>
            </div>

            <div className='flex py-50 flex-col md:flex-row-reverse'>
                <div className=' w-full p-5 flex-1 flex flex-col gap-10 relative'>
                    <div 
                        className='rounded-xl overflow-hidden w-3/10 aspect-4/5 bg-center bg-cover'
                        style={{backgroundImage : `url(${ex1Img})`}}
                    >
                    </div>
                    
                    <div 
                        className='rounded-xl overflow-hidden w-6/10 aspect-4/5 absolute z-20 top-25 right-5 
                                   bg-center bg-cover'
                        style={{backgroundImage : `url(${ex2Img})`}}
                    >

                    </div>                    
                    
                    <div 
                        className='rounded-xl overflow-hidden w-3/10 aspect-4/5 bg-center bg-cover'
                        style={{backgroundImage : `url(${ex3Img})`}}
                    >
                    </div>

                </div>
                <div className=' flex flex-col justify-start items-start gap-5 lg:gap-10 p-5 lg:pl-[10%] flex-1'>
                    <span className=' text-orange-300'>EXPERIENCES</span>
                    <h1 className='  text-3xl'>We Provide You The Best Experience</h1>
                    <p>You don't have to worry about the result because all of these interiors are made by people 
                    who are professionals in their fields with an elegant and lucurious style and with premium quality materials</p>
                    <a>More info---</a>
                </div>
            </div>
        </section>
    );

}


export default MoreAbout;