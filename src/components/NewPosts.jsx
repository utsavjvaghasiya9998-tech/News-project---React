import { FaAngleRight, FaRegBookmark } from "react-icons/fa";
import { Npost } from "../content/content";
import { NewPOstApp } from "./NewPostsApp";
import { useState } from "react";


export const NewPOst = () => {
    const [showAll, setShowAll] = useState(false);
    const visiblePosts = showAll ? Npost : Npost.slice(0, 6);

    return (<>
        <NewPOstApp />
        <section className="hidden sm:block p-3 mt-10 px-10 max-w-[1360px] mx-auto">
            <div className="flex justify-between">
                <div className="flex gap-1.5 items-center">
                    <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                    <h1>New Post</h1>
                </div>
                <div className="flex justify-between gap-2">
                    <button
                        className="custom-pre bg-gray-100 text-sm text-gray-400 cursor-pointer p-2 rounded-xl flex items-center justify-center  "
                        onClick={()=>setShowAll(!showAll)}
                    >
                        {showAll ? "Show Less" : "Show All"}
                        <FaAngleRight className="text-gray-400 text-sm" />
                    </button>

                </div>
            </div>
            <div className=" newpost relative py-6  grid lg:grid-cols-2 max:lg:grid-cols-1 gap-1">
                {
                    visiblePosts.map((c, i) => {
                        return (
                            <div key={i} className="p-1 ">
                                <div className="bg-white p-4 rounded-xl shadow-[0_0_10px_0_rgba(0,0,0,0.12)] flex flex-col sm:flex-row items-start sm:items-center gap-4 max-w-[600px] mx-auto">
                                    {/* Image Section */}
                                    <div className="shrink-0 w-full sm:w-[200px]">
                                        <img
                                            src={c.img}
                                            alt={c.cname}
                                            className="w-full h-[180px] object-cover rounded-xl"
                                        />
                                    </div>

                                    {/* Content Section */}
                                    <div className="flex flex-col justify-between flex-1 space-y-3">
                                        {/* Title & Description */}
                                        <div className="space-y-2">
                                            <h1 className="text-sm sm:text-base font-bold line-clamp-1">
                                                {c.header}
                                            </h1>
                                            <p className="line-clamp-2 text-[12px] sm:text-[13px] text-gray-500">
                                                {c.content}
                                            </p>
                                        </div>

                                        {/* Writer Info */}
                                        <div className="bg-gray-100 p-2 rounded-xl flex justify-between items-center">
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={c.w_img}
                                                    alt="avatar"
                                                    className="w-10 h-10 rounded-xl object-cover"
                                                />
                                                <div className="leading-tight">
                                                    <p className="text-sm font-medium">{c.w_name}</p>
                                                    <p className="text-xs text-gray-400">{c.w_date}</p>
                                                </div>
                                            </div>
                                            <FaRegBookmark className="text-xl text-gray-400 cursor-pointer" />
                                        </div>
                                    </div>
                                </div>

                            </div>
                        );
                    })
                }
            </div>
        </section>
    </>);
}