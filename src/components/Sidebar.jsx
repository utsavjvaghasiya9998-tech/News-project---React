import { useState } from "react";
import { FaChevronUp, FaChevronDown, FaAngleRight } from "react-icons/fa";
import { FiX } from "react-icons/fi";
import { NavLink, useNavigate } from "react-router-dom";

export const Sidebar = ({ menuOpen, setMenuOpen }) => {
    const [openDropdown, setOpenDropdown] = useState(null);
    const navigate = useNavigate();

    const closeAndNavigate = (url) => {
        navigate(url);
        setMenuOpen(false);
    };

    return (
        <>
            {/* Sidebar (Mobile) */}
            <div
                className={`fixed top-0 left-0 h-full w-3/4 sm:w-1/2 bg-white shadow-xl z-50 transform transition-transform duration-300 ${
                    menuOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                <div className="flex justify-between items-center p-4">
                    <h1 className="text-xl text-[#FC4308] font-bold">MEGA.news</h1>
                    <button
                        onClick={() => setMenuOpen(false)}
                        className="bg-gray-100 p-2 rounded-lg"
                    >
                        <FiX size={20} />
                    </button>
                </div>

                <ul className="space-y-4 text-gray-800 font-medium">

                    {/* === Categories === */}
                    <li
                        className="block lg:hidden relative group hover:text-[#FC4308] transition-colors"
                        onClick={() => closeAndNavigate("/categories")}
                    >
                        <button
                            className="w-full flex justify-between items-center bg-[#F5F5F5] px-3 py-2 rounded-lg relative overflow-hidden hover:bg-gray-100 transition-colors duration-300"
                        >
                            <span className="flex items-center gap-2 ml-3 text-black font-semibold transition-colors">
                                Categories
                                <span className="absolute left-1/2 bottom-2 w-0 h-[3px] bg-[#FC4308] transition-all duration-300 group-hover:w-2 group-hover:left-6 rounded-3xl"></span>
                            </span>

                            <FaAngleRight className="text-gray-500" />
                        </button>
                    </li>

                    {/* === Pages === */}
                    <li className="relative group">
                        <button
                            onClick={() =>
                                setOpenDropdown(openDropdown === "pages" ? null : "pages")
                            }
                            className="w-full flex justify-between items-center px-3 py-2 relative rounded-lg hover:bg-gray-100 transition-all duration-300"
                        >
                            <span className="ml-2 ">
                                Pages
                                <span className="absolute left-1/2 bottom-2 w-0 h-[3px] bg-[#FC4308] transition-all duration-300 group-hover:w-2 group-hover:left-5 rounded-3xl"></span>
                            </span>

                            {openDropdown === "pages" ? (
                                <FaChevronUp className="text-gray-500 group-hover:text-[#FC4308] transition-colors duration-300" />
                            ) : (
                                <FaChevronDown className="text-gray-500 group-hover:text-[#FC4308] transition-colors duration-300" />
                            )}
                        </button>

                        {openDropdown === "pages" && (
                            <ul className="mt-2 space-y-2 text-sm bg-[#F5F5F5] w-full p-2">
                                {["Sub Menu One", "Sub Menu Two", "Sub Menu Three", "Sub Menu Four"].map(
                                    (page) => (
                                        <li
                                            key={page}
                                            className="cursor-pointer relative group p-2 rounded-md hover:bg-gray-100 hover:text-[#FC4308] transition-colors duration-300"
                                            onClick={() => setMenuOpen(false)}  // Close sidebar on click
                                        >
                                            {page}
                                        </li>
                                    )
                                )}
                            </ul>
                        )}
                    </li>

                    {/* === Contact Us === */}
                    <li className="relative group">
                        <NavLink
                            to="/contact"
                            onClick={() => setMenuOpen(false)}
                            className="block px-3 py-2 pl-4 rounded-md hover:bg-gray-100 "
                        >
                            Contact Us
                            <span className="absolute left-1/2 bottom-2 w-0 h-[3px] bg-[#FC4308] transition-all duration-300 group-hover:w-2 group-hover:left-4 rounded-3xl"></span>
                        </NavLink>
                    </li>

                    {/* === About Us === */}
                    <li className="relative group">
                        <NavLink
                            to="/about"
                            onClick={() => setMenuOpen(false)}
                            className="block px-3 py-2 pl-4 rounded-md hover:bg-gray-100 "
                        >
                            About Us
                            <span className="absolute left-1/2 bottom-2 w-0 h-[3px] bg-[#FC4308] transition-all duration-300 group-hover:w-2 group-hover:left-4 rounded-3xl"></span>
                        </NavLink>
                    </li>
                </ul>
            </div>

            {/* Background Overlay */}
            {menuOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-40"
                    onClick={() => setMenuOpen(false)}
                ></div>
            )}
        </>
    );
};
