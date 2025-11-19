// Pagination.jsx
import { FaAngleRight, FaAngleLeft } from "react-icons/fa";

export const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    return (
        <div className="flex justify-start items-center gap-2 py-4 mb-12">

            {/* Page Numbers */}
            {Array.from({ length: totalPages }).map((_, i) => (
                <button
                    key={i}
                    onClick={() => onPageChange(i + 1)}
                    className={`px-4 py-2 rounded 
                        ${currentPage === i + 1
                            ? "bg-[#F5F5F5] text-black"
                            : "bg-white"}
                    `}
                >
                    {i + 1}
                </button>
            ))}

            {/* Next */}
            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-2 bg-gray-300 rounded text-gray-600 disabled:opacity-50"
            >
                Next <FaAngleRight className="inline-flex"/>
            </button>
        </div>
    );
};
