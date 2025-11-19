import { FaRegCommentDots } from "react-icons/fa";

export const CommentForm = () => {
    return (<>
        <form >
            <div className="grid grid-cols-1 lg:grid-cols-2 max-sm:justify-between max-sm:mx-auto justify-between gap-4 items-start">
                <div className="flex flex-col space-y-2">
                    <label htmlFor="Name">Name</label>
                    <input type="text" name="Name" id="Name" className="rounded-md outline-0 p-2 bg-gray-100" />
                    <label htmlFor="Website">Website</label>
                    <input type="text" name="Website" id="Website" className="rounded-md outline-0 p-2 bg-gray-100" />
                    <label htmlFor="Email">Email</label>
                    <input type="email" name="Email" id="Email" className="rounded-md outline-0 p-2 bg-gray-100" />
                </div>
                <div className="flex flex-col space-y-2">
                    <label htmlFor="Comment">Comment</label>
                    <textarea name="comment" id="Comment" placeholder="Search Enything" className="h-50 rounded-md bg-gray-100 p-2 outline-0 resize-none text-sm"></textarea>
                </div>
            </div>
            <div className="rounded-md my-2 p-2 text-sm font-bold flex flex-col sm:flex-row justify-between gap-3 w-full">

                {/* LEFT BOX */}
                <div className="flex bg-gray-100 w-full sm:w-[75%] lg:w-[80%] justify-between p-2 items-center flex-col sm:flex-row gap-3 rounded-md">

                    {/* TEXT */}
                    <p className="px-2 text-center sm:text-left">Rate the usefulness of the article</p>

                    {/* ICONS + BUTTON */}
                    <div className="flex gap-2 items-center flex-wrap justify-center sm:justify-end">
                        <img src="./icon/icon1.png" alt="icon" />
                        <img src="./icon/icon2.png" alt="icon" />
                        <img src="./icon/icon3.png" alt="icon" />
                        <img src="./icon/icon4.png" alt="icon" />

                        <button className="px-3 py-2 bg-[#26DE81] flex gap-2 text-white rounded-lg hover:bg-[#F81539BF] items-center transition">
                            <img src="./icon/icon.png" alt="icon"/>
                            Good
                        </button>
                    </div>
                </div>

                {/* COMMENT BUTTON */}
                <span className="flex items-center whitespace-nowrap justify-center sm:justify-end gap-2 p-2 px-4 rounded-md text-white bg-[#F81539BF] w-full sm:w-auto cursor-pointer hover:bg-[#F81539] transition">
                    <FaRegCommentDots />
                    <p className="text-sm">Send Comment</p>
                </span>

            </div>


        </form>
    </>);
}