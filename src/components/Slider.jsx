import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

export const Slider = () => {
    return (
        <section className="px-8 py-3 max-w-[1360px] mx-auto max-sm:hidden ">
            <div className="md:grid grid-cols-2 justify-center gap-5">
                {/* Left Side */}
                <div className="md:grid grid-cols-2 gap-5 hidden">
                    <div className="relative">
                        <img
                            src="/car/05.jpg"
                            alt="Car"
                            className="w-[360px] h-[400px] rounded-md"
                        />
                        <div className="absolute bg-white/75 bottom-3 rounded-md mx-3 my-1 space-y-2 px-3 py-2 backdrop-blur-sm">
                            <h1 className="text-xl line-clamp-1">How to Drive a Car Safely</h1>
                            <p className="text-gray-500 line-clamp-2 text-sm">
                                Ah, the joy of the open road—it’s a good feeling. But if you’re
                                new to driving, you may feel a little nervous about getting
                                behind the wheel. Don’t worry. While it’s true that accidents can
                                happen to anybody, there are things you can do to drive safely
                                and do your best to avoid them.
                            </p>
                        </div>
                    </div>

                    <div className="relative">
                        <img
                            src="/music/08.jpg"
                            alt="Music"
                            className="w-[360px] h-[400px] rounded-md"
                        />
                        <div className="absolute bg-white/75 bottom-3 rounded-md mx-3 my-1 space-y-2 px-3 py-2 backdrop-blur-sm">
                            <h1 className="text-xl line-clamp-1">How to Make Dance Music</h1>
                            <p className="text-gray-500 line-clamp-2 text-sm">
                                Download torrents from verified or trusted uploaders. If you're
                                a BitTorrent user looking for safety tips, use this method. Both
                                of the big-name BitTorrent indexers (The Pirate Bay and
                                KickAssTorrents) use symbols to highlight torrents uploaded by
                                verified users.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Side (Swiper) */}
                <div className="relative justify-center">
                    <Swiper
                        modules={[Navigation]}
                        navigation={{
                            nextEl: '.custom-next',
                            prevEl: '.custom-prev',
                        }}
                        spaceBetween={20}
                        slidesPerView={1}
                        loop={true}
                        className="rounded-2xl"
                    >
                        <SwiperSlide>
                            <img
                                src="/technology/01.jpg"
                                alt="Tech"
                                className="md:w-[645px] md:h-[400px] rounded-2xl"
                            />
                            <div className="absolute bg-white/75 bottom-3 rounded-md mx-3 my-1 space-y-2 px-3 py-2 backdrop-blur-sm">
                                <h1 className="text-xl line-clamp-1">Why I Stopped Using Multiple Monitor</h1>
                                <p className="text-gray-500 line-clamp-2 text-sm">
                                    A Single Monitor Manifesto — Many developers believe multiple monitors improve productivity. Studies have proven it, right? Well, keep in mind, many of those studies are commissioned from monitor manufacturers like
                                </p>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <img
                                src="/technology/02.jpg"
                                alt="Tech"
                                className="md:w-[645px] max-md:w-[690px] h-[400px] rounded-2xl"
                            />
                            <div className="absolute bg-white/75 bottom-3 rounded-md mx-3 my-1 space-y-2 px-3 py-2 backdrop-blur-sm">
                                <h1 className="text-xl line-clamp-1">Why I Stopped Using Multiple Monitor</h1>
                                <p className="text-gray-500 line-clamp-2 text-sm">
                                    A Single Monitor Manifesto — Many developers believe multiple monitors improve productivity. Studies have proven it, right? Well, keep in mind, many of those studies are commissioned from monitor manufacturers like
                                </p>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <img
                                src="/technology/03.jpg"
                                alt="Tech"
                                className="md:w-[645px] max-md:w-[690px] h-[400px] rounded-2xl"
                            />
                            <div className="absolute bg-white/75 bottom-3 rounded-md mx-3 my-1 space-y-2 px-3 py-2 backdrop-blur-sm">
                                <h1 className="text-xl line-clamp-1">Why I Stopped Using Multiple Monitor</h1>
                                <p className="text-gray-500 line-clamp-2 text-sm">
                                    A Single Monitor Manifesto — Many developers believe multiple monitors improve productivity. Studies have proven it, right? Well, keep in mind, many of those studies are commissioned from monitor manufacturers like
                                </p>
                            </div>
                        </SwiperSlide>
                    </Swiper>

                    {/* Custom Navigation Buttons */}
                    <button
                        className="custom-prev absolute top-1/2 left-4 -translate-y-1/2 
                                bg-white shadow-lg p-3 rounded-full flex items-center justify-center transition-all duration-300 z-10"
                    >
                        <FaAngleLeft className="text-gray-600 text-xl" />
                    </button>

                    <button
                        className="custom-next absolute top-1/2 right-4 -translate-y-1/2 
                            bg-white shadow-lg p-3 rounded-full flex items-center justify-center 
                            transition-all duration-300 z-10"
                    >
                        <FaAngleRight className="text-gray-600 text-xl" />
                    </button>
                </div>
            </div>
        </section>
    );
};
