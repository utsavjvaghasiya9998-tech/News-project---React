import { useState } from "react";
import { IoMdHome } from "react-icons/io";
import { FaBookmark, FaUser, FaAngleDoubleUp } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export const FooterApp = () => {
    const [active, setActive] = useState("home");

    const icons = [
        { id: "home", label: "Home", icon: <IoMdHome size={20} />, link: "/" },
        { id: "bookmark", label: "Bookmark", icon: <FaBookmark size={20} />, link: "/Profile" },
        { id: "user", label: "Profile", icon: <FaUser size={20} />, link: "/Profile?tab=Send+Post" },
        { id: "up", label: "More", icon: <FaAngleDoubleUp size={20} />},
    ];

    return (
        <footer className="footerApp sm:hidden rounded-t-2xl fixed bottom-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-t border-gray-200">
            <div className="flex justify-around items-center py-3">
                {icons.map((item, i) => (
                    <NavLink
                        key={i}
                        to={item.link}
                        onClick={() => setActive(item.id)}
                        className={`flex items-center justify-center gap-2 px-3 py-2 rounded-xl transition-all duration-300
                            ${active === item.id
                                ? "bg-[#F81539BF] text-white shadow-md scale-105"   // ACTIVE → always red
                                : "text-gray-600 hover:bg-[#F81539BF] hover:text-white"  // INACTIVE → hover red
                            }`}

                    >
                        <span>{item.icon}</span>
                        {active === item.id && i !== icons.length - 1 && (
                            <span className="text-[12px] font-medium">{item.label}</span>
                        )}
                    </NavLink>
                ))}
            </div>
        </footer>
    );
};
