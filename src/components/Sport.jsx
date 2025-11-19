import { useState } from "react";
import { data } from "../pages/Index";
import Breadcrumbs from "./Breadcrumbs";
import { Post } from "../AppComponent/Post";
import { Ppost } from "../content/content";

export const Sport = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    
    return (<section className="p-3 md:px-10  max-w-[1360px] mx-auto">
        <div className="my-2">
            <Breadcrumbs />
        </div>
        <main className="py-5">
            <div className="bg-gray-100 rounded-md p-3 ">
                <ul className="flex justify-start gap-4">
                    {
                        data.map((c, i) => {
                            return <li key={i}
                                onClick={() => setActiveIndex(i)}
                                className={`text-[12px] cursor-pointer transition-all
                                ${activeIndex === i ? "text-[#F81539] font-semibold" : "text-gray-700"}
                                `}
                            >
                                {c}
                            </li>
                        })
                    }
                </ul>
            </div>
            <div className="flex gap-1.5 items-center mt-4">
                <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                <h1>Category : sport</h1>
            </div>
            <Post data={Ppost}/>
        </main>
    </section>);
}