import { FaFile, FaTelegramPlane } from "react-icons/fa";
import Breadcrumbs from "../components/Breadcrumbs";
import { explanation } from "../components/SPost";

export const Contact = () => {
    return (<>
        <section className="p-3 md:px-10 max-w-[1360px] mx-auto">
            <div className="my-2">
                <Breadcrumbs />
            </div>
            <form className="flex flex-col gap-4">
                <div className="flex flex-col">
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
                        <div className="lg:w-1/2">
                            <label htmlFor="Email">Email</label>
                            <input type="email" id="Email" className="w-full bg-gray-100 p-1 outline-0 rounded-md" />
                        </div>

                    </div>

                </div>
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 w-full">
                    {/* Left Side: Explanation + Textarea */}
                    <div className="lg:col-span-4">
                        <p className="font-medium mb-2">Explanation</p>
                        <div className="shadow-2xl w-full p-4 rounded-md">
                            {/* Tags / Items */}
                            <div className="flex flex-wrap gap-3 mb-4">
                                {explanation.map((c, i) => (
                                    <div key={i}>
                                        <div className="flex gap-2 items-center bg-gray-100 rounded-md px-3 py-1 hover:bg-[#F81539BF] text-sm text-gray-500 hover:text-white cursor-pointer">
                                            <span>{c.img}</span>
                                            <p className="hidden sm:block">{c.con}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Textarea */}
                            <div className="bg-gray-100 p-2 rounded-md h-60">
                                <textarea
                                    name="description"
                                    id="desc"
                                    placeholder="Type..."
                                    className="resize-none w-full h-full p-2 text-sm outline-none bg-gray-100"
                                ></textarea>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: File Upload + Send Button */}
                    <div className="lg:col-span-1 flex flex-col">
                        <label htmlFor="Image" className="font-medium mb-2">Add File</label>
                        <div className="bg-gray-100 border-4 border-dashed text-gray-400 h-80 rounded-md flex justify-center items-center flex-col">
                            <span className="text-4xl"><FaFile /></span>
                            <p className="text-[12px] mt-1">Drop image here, paste or</p>
                            <div className="mt-4">
                                <label className="inline-flex items-center gap-2 border px-4 py-2 cursor-pointer rounded-xl hover:bg-gray-200">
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

                        {/* Send Button */}
                        <div className="flex justify-end mt-4">
                            <button className="bg-gray-100 rounded-md p-2 px-3 hover:bg-[#F81539BF] hover:text-white flex items-center gap-2 text-sm text-gray-500">
                                <FaTelegramPlane />
                                Send
                            </button>
                        </div>
                    </div>
                </div>


            </form>
        </section>

    </>);
}