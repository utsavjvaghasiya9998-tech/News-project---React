import { useState } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';


export const LatestApp = () => {
    const [showAll, setShowAll] = useState(false);
    return (
        <section className="md:hidden p-3 mt-10 px-7 ">
            {/* post header */}
            <div className="flex justify-between">
                <div className="flex gap-1.5 items-center">
                    <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                    <h1>Latest Video</h1>
                </div>
                <div className="flex justify-between gap-2">
                    <button
                        className=" bg-gray-300 text-sm text-gray-800  p-2 rounded-xl flex items-center justify-center  "
                        onClick={() => setShowAll(!showAll)}
                    >
                        {showAll ? "Show Less" : "Show All"}
                        <FaAngleRight className="text-gray-800 text-sm" />
                    </button>

                </div>
            </div>
            {/* content */}
            <div className="relative justify-center py-7">
                <Swiper
                    modules={[Navigation]}
                    navigation={{
                        nextEl: ".next",
                        prevEl: ".prev",
                    }}
                    spaceBetween={20}
                    slidesPerView={1}
                    loop={true}
                    className="rounded-2xl relative"
                >
                    {/* Slide 1 */}
                    <SwiperSlide>
                        <img
                            src="/technology/01.jpg"
                            alt="Tech"
                            className="w-full max-w-[690px] mx-auto 
                 h-[180px] sm:h-[250px] md:h-[400px] 
                 object-cover rounded-t-2xl"
                        />
                        <div className="w-full max-w-[690px] mx-auto bg-gray-300 rounded-b-md space-y-2 px-3 py-2 backdrop-blur-sm">
                            <h1 className="text-sm line-clamp-1">Why I Stopped Using Multiple Monitor</h1>
                        </div>
                    </SwiperSlide>

                    {/* Slide 2 */}
                    <SwiperSlide>
                        <img
                            src="/technology/02.jpg"
                            alt="Tech"
                            className="w-full max-w-[690px] mx-auto 
                 h-[180px] sm:h-[250px] md:h-[400px] 
                 object-cover rounded-t-2xl"
                        />
                        <div className="w-full max-w-[690px] mx-auto bg-gray-300 rounded-b-md space-y-2 px-3 py-2 backdrop-blur-sm">
                            <h1 className="text-sm line-clamp-1">Why I Stopped Using Multiple Monitor</h1>
                        </div>
                    </SwiperSlide>

                    {/* Slide 3 */}
                    <SwiperSlide>
                        <img
                            src="/technology/03.jpg"
                            alt="Tech"
                            className="w-full max-w-[690px] mx-auto 
                 h-[180px] sm:h-[250px] md:h-[400px] 
                 object-cover rounded-t-2xl"
                        />
                        <div className="w-full max-w-[690px] mx-auto bg-gray-300 rounded-b-md space-y-2 px-3 py-2 backdrop-blur-sm">
                            <h1 className="text-sm line-clamp-1">Why I Stopped Using Multiple Monitor</h1>
                        </div>
                    </SwiperSlide>
                </Swiper>

                {/* Navigation Buttons */}
                <button
                    className="prev absolute top-1/2 left-2 sm:left-4 -translate-y-1/2 
             bg-white shadow-lg p-2 rounded-full flex items-center justify-center 
             transition-all duration-300 z-10"
                >
                    <FaAngleLeft className="text-gray-600 text-base sm:text-lg" />
                </button>

                <button
                    className="next absolute top-1/2 right-2 sm:right-4 -translate-y-1/2 
             bg-white shadow-lg p-2 rounded-full flex items-center justify-center 
             transition-all duration-300 z-10"
                >
                    <FaAngleRight className="text-gray-600 text-base sm:text-lg" />
                </button>

                {/* Play Button (centered) */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                z-10 flex items-center justify-center">
                    <img src="./icon/play.png" alt="play" className="w-12 sm:w-14 md:w-16" />
                </div>

            </div>
        </section>);
}