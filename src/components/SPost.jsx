import { FaAlignLeft, FaCode, FaEye, FaEyeDropper, FaImage, FaLink, FaSave, FaTelegramPlane, FaVideo } from "react-icons/fa";
import useScreenSize from "../common/ScreeenSize";
import { ImageGallary } from "./ImageGallary";
export const explanation = [
    { img: <FaImage />, con: "Image" }, { img: <FaEyeDropper />, con: "Color" }, { img: <FaCode />, con: "Text" },
    { img: <FaAlignLeft />, con: "Align" }, { img: <FaLink />, con: "Link" }
]
export const SPost = ({ type }) => {


    const icon = [{ img: <FaSave />, con: "Draft" }, { img: <FaEye />, con: "Preview" }, { img: <FaTelegramPlane />, con: "Public" }];
    const width = useScreenSize();
    return (<>
        <section className="pb-10">
            <form className="flex flex-col lg:flex-row gap-4">
                <div className="flex flex-col lg:w-[75%]">
                    <div className="flex flex-col lg:flex-row lg:gap-3 space-y-2 w-full ">
                        <div className="lg:w-1/2">
                            <label htmlFor="title">Title</label>
                            <input type="text" id="title" className="w-full bg-gray-100 p-1 outline-0 rounded-md" />
                        </div>
                        <div className="lg:w-1/2">
                            <label htmlFor="Tags">Add Tags</label>
                            <span className=" bg-gray-100 flex rounded-md">
                                <input type="text" id="Tags" className=" w-full p-1 outline-0 " />
                                <button className="right-0 bg-gray-200 px-2 m-1 rounded-md">+</button>
                            </span>
                        </div>

                    </div>
                    <div className="py-3">
                        <p>Explanation</p>
                        <div className="shadow-2xl w-full p-3 rounded-md">
                            <div className="flex  max-lg:justify-between lg:justify-items-start gap-3  ">
                                {
                                    explanation.map((c, i) => {
                                        return (
                                            <div key={i} >
                                                <div className=" flex gap-1 p-3 items-center bg-gray-100 rounded-md p-1 hover:bg-[#F81539BF] text-sm text-gray-500 hover:text-white">
                                                    <span>{c.img}</span>
                                                    <p className="hidden sm:block">{c.con}</p>
                                                </div>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                            <div className="my-2 bg-gray-100 p-2 rounded-md h-60">
                                <textarea name="description" id="desc" placeholder="Type..." className="resize-none text-sm"></textarea>
                            </div>
                        </div>
                    </div>
                    {type !== "image" && width > 1024 && ( // desktop breakpoint >1024px
                        <ImageGallary className="order-3" />)}
                </div>
                <div className="lg:w-[30%]">
                    {
                        type == 'image' ? <label htmlFor="Image" >Add Image</label> : <label htmlFor="Image" >Add Video</label>
                    }
                    <div className="bg-gray-100 border-4 border-dashed   text-gray-400 h-80 rounded-md flex justify-center items-center flex-col mt-2">
                        <span> {type == 'image' ? <FaImage className="w-30 h-30" /> : <FaVideo className="w-30 h-30" />}</span>
                        <p className="text-[12px]">Drop image here, paste or</p>
                        <div className="py-4">
                            <label className="inline-flex items-center gap-2 border px-4 py-1 cursor-pointer rounded-xl">
                                + Select
                                <input
                                    type="file"
                                    className="hidden"
                                    accept="image/*"
                                    onChange={(e) => {
                                        if (e.target.files.length > 0) {
                                            console.log("Selected file:", e.target.files[0]);
                                        }
                                    }}
                                />
                            </label>
                        </div>
                    </div>
                    {type !== "image" && width <= 1024 && ( // mobile + tablet
                        <ImageGallary className="order-3" />
                    )}
                    <div className="flex justify-between  sm:justify-end sm:gap-8 items-center my-4 order-last">
                        {icon.map((c, i) => { return <div key={i} className="bg-gray-100 rounded-md p-2 px-3 hover:bg-[#F81539BF] hover:text-white cursor-pointer  flex items-center gap-1 text-[14px] text-gray-500"><span>{c.img}</span><p>{c.con}</p></div> })}
                    </div>

                </div>
            </form>
        </section>
    </>);
}
