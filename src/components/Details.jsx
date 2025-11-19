import { CiCalendar } from "react-icons/ci";
import Breadcrumbs from "./Breadcrumbs";
import { FaRegCommentDots } from "react-icons/fa";
import { IoMdFolderOpen } from "react-icons/io";
import { DetailsSidebar } from "./DetailsSidebar";
import { Comment } from "../common/Comment";
import { useLocation, useSearchParams } from "react-router-dom";
import { useEffect } from "react";

export const Details = () => {
    const { state } = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();
    console.log('state---', state);
    
    // ⭐ Add title into URL when page loads
    // useEffect(() => {
    //     if (state?.header) {
    //         const params = new URLSearchParams(searchParams);
    //         params.set("title", state.header); // ← ADD TITLE TO URL
    //         setSearchParams(params, { replace: true }); // update URL without refresh
    //     }
    // }, [state?.header]);

    return (
        <section className="p-3 md:px-10 max-w-[1360px] mx-auto">
            <div className="my-2">
                <Breadcrumbs header={state?.header}/>
            </div>

            {/* Main Layout */}
            <div className="flex flex-col lg:flex-row gap-6">

                {/* LEFT SIDE */}
                <div className="w-full lg:w-[70%] space-y-6 mb-4">

                    {/* Main Banner + Title Section */}
                    <div className="md:bg-gray-100 p-4 rounded-xl space-y-4">
                        <h1 className="text-xl md:text-2xl font-semibold leading-snug">
                            {state?.header}
                        </h1>

                        <img
                            src={state?.img}
                            alt="sport"
                            className="rounded-lg w-full h-[240px] md:h-[450px] object-cover"
                        />

                        {/* Meta Section */}
                        <div className="flex justify-center md:gap-20 gap-6 text-gray-500 text-sm flex-wrap">
                            <span className="flex items-center gap-2">
                                <CiCalendar />
                                <p className="text-xs">July 14 , 2022</p>
                            </span>
                            <span className="flex items-center gap-2">
                                <FaRegCommentDots />
                                <p className="text-xs">
                                    <span className="hidden sm:inline">Comments :</span> 35
                                </p>
                            </span>
                            <span className="flex items-center gap-2">
                                <IoMdFolderOpen />
                                <p className="text-xs">
                                    <span className="hidden sm:inline">Category :</span> sport
                                </p>
                            </span>
                        </div>
                    </div>

                    {/* CONTENT 1 */}
                    <div className="space-y-3 p-2">
                        <h1 className="font-bold text-[#3E3232] text-lg">
                            Don’t wait. The purpose of our lives is to be happy!
                        </h1>
                        <p className="text-sm leading-relaxed">
                            Upon arrival, your senses will be rewarded with the pleasant scent of lemongrass oil used to clean the natural wood found throughout the room, creating a relaxing atmosphere within the space. <br />
                            A wonderful serenity has taken possession of my entire soul, like these sweet mornings of spring which I enjoy with my whole heart. I am alone, and feel the charm of existence in this spot, which was created for the bliss of souls like mine. I am so happy, my dear friend, so absorbed in the exquisite.
                        </p>
                    </div>

                    {/* SUPPORTED BIG IMAGE */}
                    <div className="flex justify-center py-4">
                        <img
                            src="./sport/01.jpg"
                            alt="sport"
                            className="rounded-lg w-full md:w-[600px] h-[220px] md:h-[300px] object-cover"
                        />
                    </div>

                    {/* CONTENT 2 */}
                    <div className="space-y-3 p-2">
                        <h1 className="font-bold text-[#3E3232] text-lg">
                            Not how long, but how well you have lived is the main thing.
                        </h1>

                        <p className="text-sm leading-relaxed">
                            When you are ready to indulge your sense of excitement, check out the range of water- sports opportunities at the resort’s on-site water-sports center. Want to leave your stress on the water? The resort has kayaks, paddleboards, or the low-key pedal boats. Snorkeling equipment is available as well, so you can experience the ever-changing undersea environment. <br />
                            Not only do visitors to a bed and breakfast get a unique perspective on the place they are visiting, they have options for special packages not available in other hotel settings. Bed and breakfasts can partner easily with local businesses for a smoothly organized and highly personalized vacation experience. The Fife and Drum Inn offers options such as the Historic Triangle Package that includes three nights at the Inn, breakfasts, and admissions to historic Williamsburg, Jamestown, and Yorktown. Bed and breakfasts also lend themselves to romance. <br />
                            Part of the charm of a bed and breakfast is the uniqueness; art, décor, and food are integrated to create a complete experience. For example, the Fife and Drum retains the colonial feel of the area in all its guest rooms. Special features include antique furnishings, elegant four poster beds in some guest rooms, as well folk art and artifacts from the restoration period of the historic area available for guests to enjoy.
                        </p>
                    </div>
                </div>

                {/* RIGHT SIDEBAR */}
                <aside className="w-full lg:w-[30%]">
                    <div className="">
                        <DetailsSidebar />
                    </div>
                </aside>
            </div>
            <Comment />
        </section>
    );
};
