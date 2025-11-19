import Breadcrumbs from "../components/Breadcrumbs";
import { Latest } from "../components/LatestVideo";
import { NewPOst } from "../components/NewPosts";
import { PopularPost } from "../components/PopularPost";
import { Slider } from "../components/Slider";
import { SportSection } from "../components/SportSection";
import { TagSection } from "../components/TagSection";
import { Wheater } from "../components/Wheater";
import { Npost, Ppost } from "../content/content";

export const data = ["New","Popular", "Trendy", "Top "]
export const Index = () => {
    return (
        <div className=" lg:space-y-4 pb-10">
            <TagSection />
            <Slider />
            <PopularPost data={Ppost}c={data.filter((c) => c.toLowerCase() === "popular".toLowerCase())} />
            <SportSection />
            <NewPOst />
            <div className="bg-gray-100">
                <Latest />
            </div>
            {/* <PopularPost data={Ppost} /> */}
            <PopularPost data={Npost}c={data.filter((c) => c.toLowerCase() === "Trendy".toLowerCase())} />
            {/* <Trending/> */}
            <div className="bg-gray-100">
                <Wheater />
            </div>
            <PopularPost data={Ppost}c={data.filter((c) => c.toLowerCase() === "top ".toLowerCase())} />
            {/* <TopPost/> */}
        </div>
    );
}