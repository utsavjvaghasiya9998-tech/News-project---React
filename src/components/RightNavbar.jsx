import { FaChevronUp, FaChevronDown, FaRegBookmark, FaUserAlt } from "react-icons/fa";
import { IoSearch, IoExitOutline } from "react-icons/io5";
import { FiX } from "react-icons/fi";
import { HiDotsVertical } from "react-icons/hi";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
export const RightNavbar = () => {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    return (<>
        {/* right side nav */}
        <div className="md:flex  md:gap-6 items-center">
            {/* search */}
            <div className="search flex items-center justify-between bg-[#F5F5F5] rounded-md py-1 cursor-pointer max-sm:absolute max-md:top-5 max-md:right-5 max-md:mx-5 lg:w-[350px] ">
                <span
                    className="p-2 cursor-pointer"
                    onClick={() => setOpen(!open)}
                >
                    {open ? (
                        <FiX size={20} className="text-gray-400" />
                    ) : (
                        <HiDotsVertical className="text-gray-400 text-xl" />
                    )}
                </span>
                {open && (
                    <div className="absolute top-20  mt-2 bg-white shadow-lg rounded-lg w-40 p-2 transition-all duration-300 z-50">
                        {["Category One", "Category Two", "Category Three", "Category Four"].map(
                            (page) => (
                                <li
                                    key={page}
                                    className="p-2 list-none"
                                >
                                    {page}
                                </li>
                            )
                        )}
                    </div>
                )}
                <input type="search" name="search" id="search" placeholder="Search anything" className="w-full border-0 outline-0 p-1" />
                <span className="p-2 mr-2">
                    <IoSearch className=" text-gray-400 text-xl " />
                </span>
            </div>
            {/* user */}
            <div className="max-sm:hidden  flex md:justify-items-start  max-md:absolute max-md:top-5 max-md:right-5">
                <div className=" flex  gap-2 items-center justify-between relative">
                    <img src="/avatar/13.jpg" alt="avatar" className="w-10 rounded-lg" />
                    <p className="cursor-default">Behzad</p>
                    <div className="relative group inline-block">
                        {/* Button / Trigger */}
                        <div className="flex items-center cursor-pointer">
                            {/* Chevron Icon changes on hover */}
                            <FaChevronDown className="ml-2 text-sm text-gray-400 group-hover:hidden" />
                            <FaChevronUp className="ml-2 text-sm text-gray-400 hidden group-hover:inline" />
                        </div>

                        {/* Dropdown Menu */}
                        <div className="absolute right-0 mt-2 bg-white shadow-lg rounded-lg w-40 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                            <ul className="text-sm text-gray-600">
                                <li className="px-3 py-2  rounded-md cursor-pointer hover:text-[#FC4308]">
                                    <FaUserAlt className="inline-flex mr-2 text-sm" /> Profile
                                </li>
                                <li className="px-3 py-2 hover:text-[#FC4308] rounded-md cursor-pointer">
                                    <FaRegBookmark className="inline-flex mr-2 text-sm" /> Marked
                                </li>
                                <li className="px-3 py-2 hover:text-[#FC4308] rounded-md cursor-pointer">
                                    <IoExitOutline className="inline-flex mr-2 text-sm" /> Exit
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className=" bg-[#F5F5F5] rounded-md p-2 flex text-center">
                        <span className="p-2" onClick={()=>navigate("/Profile")}>
                            <FaRegBookmark className=" text-md " />
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </>);
}