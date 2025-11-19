import { categories } from '../content/content';
import { FaChevronUp, FaChevronDown } from "react-icons/fa";
export const Categories = ({ open }) => {

    return (<>
        <section className={`${!open ? 'md:hidden' : ''} p-1 my-1 max-sm:pb-20 `}>
            <div className='flex lg:w-[1160px]  max-md:justify-center max-md:items-center'>
                {/* left side */}
                <div className="grid grid-cols-3 gap-5 max-sm:grid-cols-2 max-md:grid-cols-2">
                    {
                        categories.map((c, i) => {
                            return (
                                <div key={i} className="flex max-sm:flex-col md:justify-items-start gap-3 ">
                                    <div className="w-[150px] h-[155px]">
                                        <img src={c.img} alt={c.cname} className="items-start rounded-xl object-cover w-full h-full object-center " />
                                    </div>
                                    <div className="pt-5 flex flex-col space-y-2 top-1">
                                        <div className="flex gap-1.5 items-center">
                                            <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                                            <h1 className="font-medium">{c.cname}</h1>
                                        </div>

                                        <ul className="space-y-2 text-gray-400 text-[12px]">
                                            {
                                                c.ccategory.map((c, i) => {
                                                    return <li key={i}>{c}</li>
                                                })
                                            }
                                        </ul>
                                    </div>
                                </div>
                            );
                        })

                    }
                </div>
                {/* Right Side  */}
                <div className='hidden relative md:block space-y-2'>
                    <div>
                        <FaChevronUp className="text-gray-500 absolute top-2 left-35 z-90" />
                        <FaChevronDown className="text-gray-500 absolute bottom-0 left-35 z-90" />
                    </div>
                    <div className='grid grid-cols-1 '>
                        <div className="relative w-[300px] h-[90px] overflow-hidden rounded-xl">
                            {/* image cropped from top */}
                            <img
                                src="/animal/08.jpg"
                                alt="animal"
                                className="w-full h-full object-cover object-bottom"
                            />

                            {/* smoke overlay (top side only) */}
                            <div className="absolute top-0 left-0 w-full h-[80%] bg-gradient-to-b from-white/90 via-white/40 to-transparent pointer-events-none"></div>
                        </div>

                    </div>
                    <div className='grid grid-cols-1 relative'>
                        <div className="relative w-[300px] h-[150px] overflow-hidden rounded-xl">
                            {/* image cropped from top */}
                            <img
                                src="./dance/07.jpg"
                                alt="dance"
                                className="w-full h-full object-cover object-center"
                            />
                        </div>
                        <div className='bg-gray-300 rounded-xl py-2 text-start  absolute w-[90%] left-5 bottom-4'>
                            <p className='text-black ml-3'>Title</p>
                        </div>
                    </div>
                    <div className='grid grid-cols-1'>
                        <div className="relative w-[300px] h-[90px] overflow-hidden rounded-xl">
                            {/* image cropped from top */}
                            <img
                                src="/animal/08.jpg"
                                alt="animal"
                                className="w-full h-full object-cover object-bottom"
                            />

                            {/* smoke overlay (top side only) */}
                            <div className="absolute bottom-0 left-0 w-full h-[80%] bg-gradient-to-t from-white/90 via-white/40 to-transparent pointer-events-none"></div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    </>);
}