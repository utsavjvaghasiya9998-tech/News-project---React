import { useState } from "react";
import { SPost } from "./SPost";

export const SendPost = ({ activeTab }) => {
    const [active, setActive] = useState(activeTab || "post"); // default to "post"

    return (
        <section>
            {/* Tabs */}
            <div className="flex gap-2 text-[14px] my-3">
                <div
                    onClick={() => setActive("post")}
                    className={`cursor-pointer px-2 py-1 rounded ${active === "post"
                            ? "bg-gray-100 text-gray-700 border-l-2 border-red-500 pl-1.5"
                            : ""
                        }`}
                >
                    Send Post
                </div>
                <div
                    onClick={() => setActive("video")}
                    className={`cursor-pointer px-2 py-1 rounded ${active === "video"
                            ? "bg-gray-100 text-gray-700 border-l-2 border-red-500 pl-1.5"
                            : ""
                        }`}
                >
                    Send Video
                </div>
            </div>

            {/* Render content based on active tab */}
            <div className="my-5">
                {active === "post" && <SPost type={'image'}/>}
                {active === "video" && <SPost type={'video'}/>}
            </div>
        </section>
    );
};
