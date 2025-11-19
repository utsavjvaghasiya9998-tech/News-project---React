import { useState, useEffect } from "react";
import { RiUserFollowLine } from "react-icons/ri";
import { Ppost } from "../content/content";
import Breadcrumbs from "./Breadcrumbs";
import { Post } from "../AppComponent/Post";
import { SendPost } from "./SendPost";
import { useSearchParams, useLocation, useNavigate } from "react-router-dom";
import { ProfilePost } from "./ProfilePost";

export const Marked = () => {
    const tabs = ["Marked", "Send Post", "Posts"];

    // Router hooks
    const [searchParams, setSearchParams] = useSearchParams();
    const location = useLocation();
    const navigate = useNavigate();

    // Get tab from URL
    const urlTab = searchParams.get("tab");

    // Set component active tab
    const [activeTab, setActiveTab] = useState(urlTab || "Marked");

    // Redirect only when pathname is "/Profile" and no tab is present
    useEffect(() => {
        if (location.pathname === "/Profile" && !urlTab) {
            navigate("/Profile?tab=Marked", { replace: true });
        }
    }, [location.pathname, urlTab, navigate]);

    // When URL changes (tab=...), update activeTab
    useEffect(() => {
        if (urlTab && urlTab !== activeTab) {
            setActiveTab(urlTab);
        }
    }, [urlTab]);

    // Handle tab click
    const handleTabClick = (tab) => {
        setActiveTab(tab);
        setSearchParams({ tab });
    };

    return (
        <section className="p-3 md:px-10 max-w-[1360px] mx-auto">
            <div className="my-2">
                <Breadcrumbs />
            </div>

            <header className="bg-gray-100 p-1 sm:p-2 rounded-md">
                <img
                    src="./abstract/05.jpg"
                    alt="abstract"
                    className="hidden sm:block object-cover w-full h-30 rounded-md"
                />

                <div className="flex items-center gap-1 justify-between sm:my-3">
                    <div className="flex items-center justify-between gap-2 md:w-[60%]">
                        <img
                            src="./avatar/01.jpg"
                            alt="avatar"
                            className="w-[70px] h-[70px] rounded-md object-cover"
                        />

                        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center text-sm sm:space-y-2 w-full">
                            <h1 className="text-sm font-bold">Louis Hoebregts</h1>

                            {/* Tabs */}
                            <div className="flex justify-between gap-2 sm:gap-4 text-gray-500">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => handleTabClick(tab)}
                                        className="relative group flex items-center gap-2 text-sm cursor-pointer"
                                    >
                                        <span
                                            className={`transition-colors duration-200 ${
                                                activeTab === tab ? "text-black" : ""
                                            }`}
                                        >
                                            {tab}
                                        </span>

                                        <span
                                            className={`
                                                absolute bottom-0 h-[3px] bg-[#FC4308] rounded-3xl
                                                transition-all duration-300
                                                ${
                                                    activeTab === tab
                                                        ? "left-0 w-3"
                                                        : "left-1/2 w-0 group-hover:w-3 group-hover:left-0"
                                                }
                                            `}
                                        ></span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <span onClick={()=>navigate("/Profile Edit")}
                    className="text-[#F81539BF] p-1 flex items-center gap-1 px-1 rounded-md sm:px-3 text-center shadow font-bold cursor-pointer">
                        <RiUserFollowLine /> 
                        <p className="hidden md:block">Edit Profile</p>
                    </span>
                </div>
            </header>

            {/* CONTENT */}
            <main className="py-2">
                {activeTab === "Marked" && <Post data={Ppost} />}
                {activeTab === "Send Post" && <SendPost data={activeTab}/>}
                {activeTab === "Posts" && <ProfilePost />}
            </main>
        </section>
    );
};
