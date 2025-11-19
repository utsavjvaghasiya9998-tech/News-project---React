import { FaAngleLeft, FaAngleRight, FaEye, FaRegStar } from "react-icons/fa";
import { LiaEditSolid } from "react-icons/lia";
import { RiDeleteBin4Line } from "react-icons/ri";
import { SwiperSlide, Swiper } from "swiper/react";
import "swiper/css";
import { Navigation } from "swiper/modules";
import "swiper/css/navigation";

export const YourPost = () => {
    const Your = [
        {
            img: "./sport/05.jpg",
            cname: "sports",
            header: "Opening Day of Boating Season, Seattle WA",
            eye: <FaEye />,
            star: <FaRegStar />,
            edit: <LiaEditSolid />,
            delete: <RiDeleteBin4Line />,
        },
        {
            img: "./sport/05.jpg",
            cname: "sports",
            header: "Opening Day of Boating Season, Seattle WA",
            eye: <FaEye />,
            star: <FaRegStar />,
            edit: <LiaEditSolid />,
            delete: <RiDeleteBin4Line />,
        },
        {
            img: "./sport/05.jpg",
            cname: "sports",
            header: "Opening Day of Boating Season, Seattle WA",
            eye: <FaEye />,
            star: <FaRegStar />,
            edit: <LiaEditSolid />,
            delete: <RiDeleteBin4Line />,
        },
        {
            img: "./sport/05.jpg",
            cname: "sports",
            header: "Opening Day of Boating Season, Seattle WA",
            eye: <FaEye />,
            star: <FaRegStar />,
            edit: <LiaEditSolid />,
            delete: <RiDeleteBin4Line />,
        },
    ]
    return (<>
        {/* post header */}
        <div className="flex justify-between mt-10">
            <div className="flex gap-1.5 items-center">
                <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                <h1> Your Post</h1>
            </div>
            <div className="flex justify-between gap-2">
                <button
                    className="custom-pre bg-gray-200  p-2 rounded-xl flex items-center justify-center transition-all duration-300 "
                >
                    <FaAngleLeft className="text-black text-sm" />
                </button>

                <button
                    className="custom-nxt bg-gray-200  p-2 rounded-xl flex items-center justify-center transition-all duration-300"
                >
                    <FaAngleRight className="text-black text-sm" />
                </button>
            </div>
        </div>
        {/* post cards */}
        <div className="relative py-6">
            <Swiper
                modules={[Navigation]}
                navigation={{
                    nextEl: ".custom-nxt",
                    prevEl: ".custom-pre",
                }}
                spaceBetween={10}
                slidesPerGroup={1}
                loop={true}
                breakpoints={{
                    0: {
                        slidesPerView: 1, // 📱 Mobile: only 1 full card
                    },
                    540: {
                        slidesPerView: 1.5, // 📲 Small tablets: 1.5 cards
                    },
                    768: {
                        slidesPerView: 2, // 💻 Tablets: 2 cards
                    },
                    1024: {
                        slidesPerView: 4, // 🖥️ Desktop: 4 cards
                    },
                }}

                className="mySwiper"
            >
                {
                    Your.map((c, i) => {
                        return (
                            <SwiperSlide key={i} className="p-1 w-[340px] h-[389px]">
                                <div
                                    className=" bg-white p-3 rounded-md shadow-[0_0_10px_0_rgba(0,0,0,0.12)] flex items-center justify-center flex-col space-y-2">
                                    <div className="mb-4 md:w-full max-md:w-full ">
                                        <img src={c.img} alt={c.cname} className="w-full h-[190px] object-cover rounded-xl" />
                                    </div>
                                    <div className="space-y-3">
                                        <h1 className="text-[12px] font-bold line-clamp-1">{c.header}</h1>
                                    </div>
                                    <div className="w-full bg-gray-100 p-2 rounded-xl flex justify-between gap-2 text-gray-500 ">
                                        <div className="flex gap-2">
                                            <span className="flex items-center gap-1">{c.eye}  <p className="text-[12px]">15k</p></span>
                                            <span className="flex items-center gap-1">{c.star} <p className="text-[12px]">4.5</p></span>
                                        </div>
                                        <div className="flex gap-2 ">
                                            <span className="flex items-center  gap-1">{c.edit} </span>
                                            <span className="flex items-center  gap-1">{c.delete} </span>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        );
                    })
                }
            </Swiper>

            {/* Smoke Overlay (right side, visible 580px–800px only) */}
            <div className="smoke-overlay absolute top-0 right-0 w-[10%] h-full bg-gradient-to-l from-white/90 via-white/40 to-transparent pointer-events-none z-20"></div>

        </div>
    </>);
}