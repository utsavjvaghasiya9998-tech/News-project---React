import { FaRegBookmark, FaRegCommentDots, FaTelegramPlane } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export const DetailsSidebar = () => {
    const social = [
        { icon: <FaTelegramPlane />, name: "Share" },
        { icon: <FaRegBookmark />, name: "Marking",link:"/profile" },
        { icon: <FaRegCommentDots />, name: "Comment" },
    ];
    const navigate = useNavigate();
    const Top = [
        {
            img: "./car/03.jpg",
            header: "How to Spend the Perfect Day on Croatia’s Most Magical Island",
        },
        {
            img: "./car/03.jpg",
            header: "How to Spend the Perfect Day on Croatia’s Most Magical Island",
        },
        {
            img: "./car/03.jpg",
            header: "How to Spend the Perfect Day on Croatia’s Most Magical Island",
        },
        {
            img: "./car/03.jpg",
            header: "How to Spend the Perfect Day on Croatia’s Most Magical Island",
        },
        {
            img: "./car/03.jpg",
            header: "How to Spend the Perfect Day on Croatia’s Most Magical Island",
        },
    ]
    return (
        <>
            {/* GRID:
                Mobile (default): 1 column
                Tablet (sm):     2 columns (Social+User | Tags)
                Desktop (lg):    1 column stacked (Social, User, Tags, Ads)
            */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 w-full">

                {/* ------------------------------------------
                    SOCIAL + USER  (Left side on Tablet)
                ------------------------------------------- */}
                <div className="flex flex-col gap-4 sm:order-1 lg:order-1 w-full">

                    {/* SOCIAL */}
                    <div className="flex justify-between gap-2 items-center w-full">
                        {social.map((c, i) => (
                            <div onClick={()=>navigate("/Profile")}
                                key={i}
                                className="bg-gray-100 rounded-lg px-3 py-1 hover:bg-[#F81539] transition w-full text-center cursor-pointer"
                            >
                                <span className="flex items-center justify-center gap-2 text-gray-600 hover:text-white text-xs">
                                    {c.icon} {c.name}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* USER */}
                    <div className="bg-gray-100 flex justify-between items-center gap-4 p-4 rounded-lg w-full">
                        <div className="flex gap-4 items-center cursor-pointer">
                            <img
                                src="./avatar/01.jpg"
                                alt="avatar"
                                className="w-[70px] h-[70px] rounded-md object-cover"
                                onClick={()=>navigate("/writer")}
                            />
                            <div className="flex flex-col gap-2">
                                <h1 className="text-sm font-bold">Louis Hoebregts</h1>
                                <span className="p-1 rounded-md text-center bg-[#F81539BF] hover:bg-[#F81539] text-white font-bold cursor-pointer">
                                    + Follow
                                </span>
                            </div>
                        </div>
                        <p className="text-sm text-gray-700 whitespace-nowrap">20 posts</p>
                    </div>
                </div>

                {/* ------------------------------------------
                    TAGS SECTION  (Right side on Tablet)
                ------------------------------------------- */}
                <div className="bg-gray-100 p-4 rounded-md sm:order-1 lg:order-2 w-full">
                    <div className="flex gap-1.5 items-center mb-2">
                        <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                        <h1 className="font-semibold text-gray-800 text-base md:text-lg">
                            Tags
                        </h1>
                    </div>

                    <ul className="text-gray-600 text-xs flex gap-2 flex-wrap">
                        <li>Montenegro</li>
                        <li>Visit Croatia</li>
                        <li>Luxury Travel</li>
                        <li>Travel Log</li>
                        <li>Paradise Island</li>
                        <li>Travel Info</li>
                    </ul>
                </div>
                {/* Top Post */}
                <div className="hidden lg:block bg-gray-100 lg:order-4 rounded-md p-3 ">
                    <div className="flex gap-1.5 items-center mb-2">
                        <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                        <h1 className="font-semibold text-gray-800 text-base md:text-lg">
                            Top Post
                        </h1>
                    </div>
                    {
                        Top.map((c, i) => {
                            return (
                                <div className="flex gap-4 items-center" key={i}>
                                    <img
                                        src={c.img}
                                        alt="avatar"
                                        className="w-[120px] h-[80px] rounded-md "
                                    />
                                    <div className="flex flex-col gap-1 my-3">
                                        <h1 className="text-sm ">{c.header}</h1>
                                        <span className="  text-gray-500 cursor-pointer">
                                            Subhead
                                        </span>
                                    </div>
                                </div>)
                        })
                    }
                </div>

                {/* ------------------------------------------
                    ADS — ALWAYS LAST, ALWAYS FULL WIDTH
                ------------------------------------------- */}
                <div className="flex flex-col md:flex-row lg:flex-col gap-4 sm:col-span-2 lg:col-span-1 order-last w-full">

                    {/* AD 1 */}
                    <div className="relative w-full h-[150px] flex items-center justify-center rounded-md overflow-hidden">
                        <div
                            className="absolute inset-0 bg-cover bg-center blur-[2px]"
                            style={{ backgroundImage: "url(./abstract/05.jpg)" }}
                        ></div>

                        <div className="relative z-10 text-white text-center">
                            <h1>Advertising</h1>
                            <p>360 px * 180 px</p>
                        </div>
                    </div>

                    {/* AD 2 */}
                    <div className="relative w-full h-[150px] flex items-center justify-center rounded-md overflow-hidden">
                        <div
                            className="absolute inset-0 bg-cover bg-center blur-[2px]"
                            style={{ backgroundImage: "url(./abstract/02.jpg)" }}
                        ></div>

                        <div className="relative z-10 text-white text-center">
                            <h1>Advertising</h1>
                            <p>360 px * 180 px</p>
                        </div>
                    </div>
                </div>

            </div>
        </>
    );
};
