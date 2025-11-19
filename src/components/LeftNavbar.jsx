
import { Link, NavLink } from "react-router-dom";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { FiMenu } from "react-icons/fi";
import { Sidebar } from "./Sidebar";
import { useEffect, useRef, useState } from "react";
import { Categories } from "../pages/Categories";

export const LeftNavbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef(null);
    const [pagesOpen, setPagesOpen] = useState(false);

    console.log(open, "open open")

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false);
                setPagesOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);
    return (
        <>
            {/* Top Navbar */}
            <div className="top-nav flex justify-items-start items-center p-4 xl:gap-18 gap-4 z-20">
                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden bg-[#F5F5F5] m-1 rounded-md p-3 flex items-center justify-center"
                    onClick={() => setMenuOpen(true)}
                >
                    <FiMenu size={20} />
                </button>
                <h1 className="max-sm:hidden text-xl text-[#FC4308] font-bold" >  <Link to="/">MEGA.news</Link></h1>

                {/* Desktop Menu */}
                <ul className="nav hidden lg:flex cursor-pointer lg:justify-between items-center xl:space-x-10 lg:space-x-5  font-semibold text-gray-700">
                    <li className="relative group flex items-center" onClick={() => {
                        setOpen(prev => !prev);
                        setPagesOpen(false)
                    }} >
                        <div
                            ref={dropdownRef}
                            className="flex items-center cursor-pointer"
                        >
                            Categories
                            <span className="absolute left-1/2 bottom-0 w-0 h-[3px] bg-[#FC4308] transition-all duration-300 group-hover:w-2 group-hover:left-0 rounded-3xl"></span>
                            {open ? (
                                <FaChevronUp className="ml-2 text-gray-400" />
                            ) : (
                                <FaChevronDown className="ml-2 text-gray-400" />
                            )}
                        </div>

                        {/* Dropdown content */}
                        {open && (
                            <div className="absolute top-10 -left-40 mt-2 bg-white shadow-lg rounded-lg p-2 transition-all duration-300 z-20">
                                <Categories open={open} />
                            </div>
                        )}
                    </li>

                    <li className="relative  groupflex items-center" >
                        <div className="flex items-center cursor-pointer group" onClick={() => {
                            setPagesOpen(prev => !prev);
                            setOpen(false)
                        }}>
                            Pages

                            <span className="absolute left-1/2 bottom-0 w-0 h-[3px] bg-[#FC4308] transition-all duration-300 group-hover:w-2 group-hover:left-0 rounded-3xl"></span>

                            {/* rotate arrow on click */}
                            {pagesOpen ? (
                                <FaChevronUp className="ml-2 text-gray-400 transition-transform" />
                            ) : (
                                <FaChevronDown className="ml-2 text-gray-400 transition-transform" />
                            )}
                        </div>

                        {/* DROPDOWN – visible only when pagesOpen = true */}
                        {pagesOpen && (
                            <div className="absolute top-10 left-0 mt-2 bg-white shadow-lg rounded-lg w-40 p-2 z-50">
                                <ul className="mt-2 space-y-2 text-sm w-full">
                                    {["Sub Menu One", "Sub Menu Two", "Sub Menu Three", "Sub Menu Four"].map(
                                        (page) => (
                                            <li
                                                key={page}
                                                className="p-1 rounded-md hover:bg-gray-100 transition-all duration-300"
                                            >
                                                {page}
                                            </li>
                                        )
                                    )}
                                </ul>
                            </div>
                        )}
                    </li>

                    <li className="relative group">
                        <NavLink
                            to="/contact"
                        >
                            Contact Us
                            <span className="absolute left-1/2 bottom-0 w-0 h-[3px] bg-[#FC4308] transition-all duration-300 group-hover:w-2 group-hover:left-0 rounded-3xl"></span>
                        </NavLink>
                    </li>
                    <li className="relative group">
                        <NavLink to="/about">
                            About Us
                            <span className="absolute left-1/2 bottom-0 w-0 h-[3px] bg-[#FC4308] transition-all duration-300 group-hover:w-2 group-hover:left-0 rounded-3xl"></span>
                        </NavLink>
                    </li>
                </ul>
            </div>
            <Sidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        </>
    );
};
