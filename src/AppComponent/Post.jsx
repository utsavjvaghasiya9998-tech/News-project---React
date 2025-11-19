import { useState } from "react";
import { FaRegBookmark } from "react-icons/fa";
import { Pagination } from "../common/Pagination";

export const Post = ({ data }) => {

    const [currentPage, setCurrentPage] = useState(1);
    const cardsPerPage = 12;

    // Pagination logic
    const lastIndex = currentPage * cardsPerPage;
    const firstIndex = lastIndex - cardsPerPage;
    const currentPosts = data.slice(firstIndex, lastIndex);
    const totalPages = Math.ceil(data.length / cardsPerPage);

    return (
        <>
            {/* ===== GRID CARDS ===== */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 py-6">
                {currentPosts?.map((c, i) => (
                    <div key={i} className="p-1">
                        <div className="bg-white p-4 rounded-xl shadow-[0_0_10px_0_rgba(0,0,0,0.12)]
                            flex flex-col sm:flex-row lg:flex-col gap-4 max-w-full mx-auto">

                            {/* Image */}
                            <div className="w-full sm:w-[200px] lg:w-full">
                                <img
                                    src={c.img}
                                    alt={c.cname}
                                    className="w-full h-[180px] object-cover rounded-xl"
                                />
                            </div>

                            {/* Content */}
                            <div className="flex flex-col justify-between flex-1 space-y-3">
                                <div className="space-y-2">
                                    <h1 className="text-sm sm:text-base font-bold line-clamp-1">
                                        {c.header}
                                    </h1>
                                    <p className="line-clamp-2 text-[12px] sm:text-[13px] text-gray-500">
                                        {c.content}
                                    </p>
                                </div>

                                {/* Writer */}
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
                ))}
            </div>

            {/* ===== PAGINATION COMPONENT ===== */}
            {totalPages > 1 && (
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={(page) => {
                        if (page >= 1 && page <= totalPages) {

                            setCurrentPage(page);

                            // ⬇ Scroll to top when page changes
                            window.scrollTo({
                                top: 100,
                                behavior: "smooth",
                            });
                        }
                    }}
                />
            )}
        </>
    );
};
