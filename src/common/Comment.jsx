import { CiCalendar } from "react-icons/ci";
import { RiShareForwardFill } from "react-icons/ri";
import { CommentForm } from "./CommentForm";
import { PopularPost } from "../components/PopularPost";
import { Ppost } from "../content/content";
import { data } from "../pages/Index";

export const Comment = () => {
    return (<>
        {/* comment section */}
        <div className="w-full lg:w-[70%] space-y-6">
            <div className="flex gap-1.5 items-center mb-2">
                <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                <h1 className="font-semibold text-gray-800 text-base md:text-lg">
                    Comments
                </h1>
            </div>
            <div className="relative bg-gray-100 max h-[250px] md:h-[200px] w-full p-3 rounded-md">
                <div className="flex justify-between gap-2">
                    <div className="flex gap-4 items-center">
                        <img
                            src="./avatar/10.jpg"
                            alt="avatar"
                            className="w-[50px] h-[50px] rounded-md "
                        />
                        <div className="flex flex-col gap-1 my-3">
                            <h1 className="text-sm ">Jon Kantner</h1>
                            <span className="flex items-center gap-1">
                                <CiCalendar className=" text-gray-600" />
                                <p className="text-[12px] text-gray-600">July 14 , 2022</p>
                            </span>
                        </div>
                    </div>
                    <div className=" p-1">
                        <span className="flex items-center gap-1 rounded-md bg-gray-200 p-2">
                            <RiShareForwardFill className=" text-gray-600" />
                            <p className="text-[12px] text-gray-600">Reply</p>
                        </span>
                    </div>
                </div>
                <h1 className="text-[13px] max-sm:py-2">When you are ready to indulge your sense of excitement, check out the range of water- sports opportunities at the resort’s on-site water-sports center. Want to leave your stress on the water? The resort has kayaks, paddleboards, or the low-key pedal boats.</h1>
                {/* overlapping content */}
                <div className=" bg-white absolute p-2 mr-3 rounded-md md:top-35 lg:left-1/7 top-52 shadow-md lg:max-w-[600px]">
                    <div className="flex justify-between gap-2">
                        <div className="flex gap-4 items-center">
                            <img
                                src="./avatar/10.jpg"
                                alt="avatar"
                                className="w-[50px] h-[50px] rounded-md "
                            />
                            <div className="flex flex-col gap-1 my-3">
                                <h1 className="text-sm ">Jon Kantner</h1>
                                <span className="flex items-center gap-1">
                                    <CiCalendar className=" text-gray-600" />
                                    <p className="text-[12px] text-gray-600">July 14 , 2022</p>
                                </span>
                            </div>
                        </div>
                        <div className=" p-1">
                            <span className="flex items-center gap-1 rounded-md bg-gray-200 p-2">
                                <RiShareForwardFill className=" text-gray-600" />
                                <p className="text-[12px] text-gray-600">Reply</p>
                            </span>
                        </div>
                    </div>
                    <h1 className="text-sm max-sm:py-2">When you are ready to indulge your sense of excitement, check out the range of water- sports opportunities at the resort’s on-site water-sports center. Want to leave your stress on the water? The resort has kayaks, paddleboards, or the low-key pedal boats.</h1>
                    <div className="flex justify-between gap-2 my-4">
                        <div className="flex gap-4 items-center">
                            <img
                                src="./avatar/10.jpg"
                                alt="avatar"
                                className="w-[50px] h-[50px] rounded-md "
                            />
                            <div className="flex flex-col gap-1 my-3">
                                <h1 className="text-sm ">Jon Kantner</h1>
                                <span className="flex items-center gap-1">
                                    <CiCalendar className=" text-gray-600" />
                                    <p className="text-[12px] text-gray-600">July 14 , 2022</p>
                                </span>
                            </div>
                        </div>
                        <div className=" p-1">
                            <span className="flex items-center gap-1 rounded-md bg-gray-200 p-2">
                                <RiShareForwardFill className=" text-gray-600" />
                                <p className="text-[12px] text-gray-600">Reply</p>
                            </span>
                        </div>
                    </div>
                    <h1 className="text-sm max-sm:py-2">When you are ready to indulge your sense of excitement, check out the range of water- sports opportunities at the resort’s on-site water-sports center. Want to leave your stress on the water? The resort has kayaks, paddleboards, or the low-key pedal boats.</h1>
                </div>
            </div>
            <div className=" bg-gray-100 p-3 rounded-md mt-120 md:mt-65">
                <div className="flex justify-between gap-2 ">
                    <div className="flex gap-4 items-center">
                        <img
                            src="./avatar/10.jpg"
                            alt="avatar"
                            className="w-[50px] h-[50px] rounded-md "
                        />
                        <div className="flex flex-col gap-1 my-3">
                            <h1 className="text-sm ">Jon Kantner</h1>
                            <span className="flex items-center gap-1">
                                <CiCalendar className=" text-gray-600" />
                                <p className="text-[12px] text-gray-600">July 14 , 2022</p>
                            </span>
                        </div>
                    </div>
                    <div className=" p-1">
                        <span className="flex items-center gap-1 rounded-md bg-gray-200 p-2">
                            <RiShareForwardFill className=" text-gray-600" />
                            <p className="text-[12px] text-gray-600">Reply</p>
                        </span>
                    </div>
                </div>
                <h1 className="text-[13px] max-sm:py-2">When you are ready to indulge your sense of excitement, check out the range of water- sports opportunities at the resort’s on-site water-sports center. Want to leave your stress on the water? The resort has kayaks, paddleboards, or the low-key pedal boats.</h1>
            </div>
            <div className="flex gap-1.5 items-center mb-2">
                <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                <h1 className="font-semibold text-gray-800 text-base md:text-lg">
                    Add A Comment
                </h1>
            </div>
            <CommentForm/>

        </div>
            <PopularPost data={Ppost}c={data.filter((c) => c.toLowerCase() === "popular".toLowerCase())} />
    </>);
}