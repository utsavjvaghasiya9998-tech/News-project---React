import { FaRegStar, FaUser } from "react-icons/fa";
import Breadcrumbs from "./Breadcrumbs";
import { LuNewspaper } from "react-icons/lu";
import { Post } from "../AppComponent/Post";
import { Ppost } from "../content/content";

export const Writer = () => {
    return (<>
        <section className="p-3 md:px-10 max-w-[1360px] mx-auto">
            <div className="my-2">
                <Breadcrumbs />
            </div>
            <header className="bg-gray-100 p-1 sm:p-2 rounded-md">
                <img src="./abstract/05.jpg" alt="abstarct" className="hidden sm:block object-cover w-full h-30 rounded-md" />
                <div className="flex items-center gap-1 justify-between sm:my-3">
                    <div className="flex items-center justify-between gap-2 md:w-[60%]">
                        <img
                            src="./avatar/01.jpg"
                            alt="avatar"
                            className="w-[70px] h-[70px] rounded-md object-cover"
                        />
                        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center text-sm sm:space-y-2 w-full">
                            <h1 className="text-sm font-bold justify-items-start">Louis Hoebregts</h1>
                            <div className="flex justify-between gap-1 sm:gap-4 text-gray-500">
                                <span className="flex items-center justify-between gap-2">
                                    <FaRegStar />
                                    <p className="text-sm"><span className="hidden sm:inline">Rate:</span>4.2</p>
                                </span>
                                <span className="flex items-center gap-2">
                                    <FaUser />
                                    <p className="text-sm"><span className="hidden sm:inline">Rate:</span>4.2</p>
                                </span>
                                <span className="flex items-center gap-2">
                                    <LuNewspaper />
                                    <p className="text-sm"><span className="hidden sm:inline">Rate:</span>4.2</p>
                                </span>
                            </div>
                        </div>
                    </div>
                    <span className="p-1 px-1 rounded-md sm:px-3 text-center bg-[#F81539BF] hover:bg-[#F81539] text-white cursor-pointer">
                        + Follow
                    </span>
                </div>
            </header>
            <main className="py-2">
                <div className="flex gap-1.5 items-center mt-4">
                    <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                    <h1>Latest Posts</h1>
                </div>
                <Post data={Ppost} />
            </main>
        </section>
    </>);
}