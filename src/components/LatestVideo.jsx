import { useState, useRef } from "react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import { LatestApp } from "./LatestApp";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { LPost } from "../content/content";

export const Latest = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const videoRef = useRef(null);

    const handlePlay = () => {
        setIsPlaying(true);
        videoRef.current.play();
    };

    return (
        <>
            <LatestApp />

            <section className="px-4 md:px-10 py-6 max-w-[1360px] mx-auto hidden md:block">
                {/* Header */}
                <div className="flex justify-between items-center py-3">
                    <div className="flex gap-1.5 items-center">
                        <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                        <h1 className="font-semibold text-gray-800 text-base md:text-lg">
                            Latest Video
                        </h1>
                    </div>

                    {/* Swiper Controls */}
                    <div className="hidden md:flex justify-between gap-2">
                        <button className="les bg-gray-200 p-2 rounded-xl flex items-center justify-center transition-all duration-300 hover:bg-gray-300">
                            <FaAngleLeft className="text-black text-sm" />
                        </button>
                        <button className="res bg-gray-200 p-2 rounded-xl flex items-center justify-center transition-all duration-300 hover:bg-gray-300">
                            <FaAngleRight className="text-black text-sm" />
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="flex flex-col md:flex-row gap-6 md:gap-5 py-6">
                    {/* Left Featured Card (Video + Image + Play) */}
                    <div className="relative md:w-[580px] h-[250px] md:h-[360px] overflow-hidden rounded-md">

                        {/* Thumbnail Image (hide when video plays) */}
                        {!isPlaying && (
                            <>
                                <img
                                    src="./music/09..jpg"
                                    alt="music"
                                    className="w-full h-full rounded-md object-cover"
                                />

                                {/* Play Button */}
                                <button
                                    onClick={handlePlay}
                                    className="absolute top-[35%] left-[45%] z-20"
                                >
                                    <img
                                        src="./icon/play.png"
                                        alt="play"
                                        className="w-10 md:w-14"
                                    />
                                </button>
                            </>
                        )}

                        {/* Video Element */}
                        <video
                            ref={videoRef}
                            className={`w-full h-full object-cover ${isPlaying ? "block" : "hidden"
                                }`}
                            controls
                        >
                            <source src="./videos/sample.mp4" type="video/mp4" />
                        </video>

                        {/* Text Box */}
                        {!isPlaying && (
                            <div className="absolute bg-white/75 bottom-3 rounded-md mx-3 my-1 space-y-2 px-3 py-2 backdrop-blur-sm z-10">
                                <h1 className="text-sm md:text-md line-clamp-1 font-medium">
                                    How Music Affects Your Brain (Plus 11 Artists To Listen To At Work)
                                </h1>
                                <p className="text-gray-500 line-clamp-2 text-[12px] md:text-[13px]">
                                    You’ve read all your free member-only stories, become a member to get unlimited access.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Right Side Swiper */}
                    <div className="relative w-full md:w-[600px] overflow-visible">
                        <Swiper
                            modules={[Navigation]}
                            navigation={{
                                nextEl: ".res",
                                prevEl: ".les",
                            }}
                            spaceBetween={20}
                            breakpoints={{
                                0: { slidesPerView: 1 },
                                768: { slidesPerView: 1.1 },
                                1024: { slidesPerView: 1.3 },
                            }}
                            className="h-[370px] overflow-visible"
                        >
                            {LPost.map((c, i) => (
                                <SwiperSlide key={i}>
                                    <div className="grid grid-cols-1 gap-5">
                                        {/* First Card */}
                                        <div className="flex gap-4 bg-white w-full h-[173px] p-2 rounded-md shadow-sm">
                                            <div className="shrink-0">
                                                <img
                                                    src={c.card[0].img}
                                                    alt={c.card[0].alt}
                                                    className="w-[120px] md:w-[150px] h-[120px] md:h-[150px] rounded-md object-cover"
                                                />
                                            </div>
                                            <div className="py-2 space-y-1">
                                                <h1 className="line-clamp-1 py-1 text-sm md:text-md font-medium">
                                                    {c.card[0].header}
                                                </h1>
                                                <p className="line-clamp-6 text-gray-500 text-[12px]">
                                                    {c.card[0].con}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Second Card */}
                                        <div className="flex gap-4 bg-white w-full h-[173px] p-2 rounded-md shadow-sm">
                                            <div className="shrink-0">
                                                <img
                                                    src={c.card[1].img}
                                                    alt={c.card[1].alt}
                                                    className="w-[120px] md:w-[150px] h-[120px] md:h-[150px] rounded-md object-cover"
                                                />
                                            </div>
                                            <div className="py-2 space-y-1">
                                                <h1 className="line-clamp-1 py-1 text-sm md:text-md font-medium">
                                                    {c.card[1].header}
                                                </h1>
                                                <p className="line-clamp-6 text-gray-500 text-[12px]">
                                                    {c.card[1].con}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        {/* Smoke Overlay (right side) */}
                        <div className="absolute top-0 right-0 w-[10%] h-full bg-gradient-to-l from-white/90 via-white/40 to-transparent pointer-events-none z-20"></div>
                    </div>
                </div>
            </section>
        </>
    );
};
