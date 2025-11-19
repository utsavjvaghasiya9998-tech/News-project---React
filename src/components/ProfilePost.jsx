import { YourPost } from "../AppComponent/YourPost";
import useScreenSize from "../common/ScreeenSize";


export const ProfilePost = () => {
    const emoji = [
        { date: "August 2022", img: "./icon/icon4.png", point: "20 Points" },
        { date: "August 2022", img: "./icon/icon4.png", point: "20 Points" },
        { date: "August 2022", img: "./icon/icon4.png", point: "20 Points" },
        { date: "August 2022", img: "./icon/icon4.png", point: "20 Points" },
        { date: "August 2022", img: "./icon/icon4.png", point: "20 Points" },
        { date: "August 2022", img: "./icon/icon4.png", point: "20 Points" },
        { date: "August 2022", img: "./icon/icon4.png", point: "20 Points" },
        { date: "August 2022", img: "./icon/icon4.png", point: "20 Points" },
        { date: "August 2022", img: "./icon/icon4.png", point: "20 Points" },
        { date: "August 2022", img: "./icon/icon4.png", point: "20 Points" },
    ];

    const width = useScreenSize();

    let limit = 9; // default mobile + desktop
    if (width >= 640 && width < 1024) {
        limit = 10; // tablet
    }

    return (
        <section>
            <div className="flex flex-col lg:flex-row w-full gap-6">
                {/* LEFT */}
                <div className="w-full lg:w-3/4">
                    <div className="flex gap-1.5 items-center my-3">
                        <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                        <h1 className="font-semibold text-gray-800 text-base md:text-lg">
                            View Post
                        </h1>
                    </div>

                    {/* Responsive Images */}
                    <div className="w-full">
                        <img
                            src="./weather/1.png"
                            alt="weather"
                            className="hidden lg:block w-full rounded-md"
                        />
                        <img
                            src="./weather/f1.png"
                            alt="weather"
                            className="hidden sm:block lg:hidden shadow-2xl rounded-md w-full h-[400px]"
                        />
                        <img
                            src="./weather/Frame 69.png"
                            alt="weather"
                            className="sm:hidden shadow-2xl rounded-md w-full h-[80%]"
                        />
                    </div>
                </div>

                {/* RIGHT */}
                <div className="w-full lg:w-1/4">
                    <div className="flex gap-1.5 items-center my-3">
                        <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                        <h1 className="font-semibold text-gray-800 text-base md:text-lg">
                            Satisfaction of posts
                        </h1>
                    </div>

                    {/* Emoji Grid */}
                    <div
                        className="shadow-[0_0_32px_0_#00000012] rounded-md p-2 gap-2 grid 
            max-sm:grid-cols-3 sm:grid-cols-5 lg:grid-cols-3 mt-7"
                    >
                        {emoji.slice(0, limit).map((c, i) => (
                            <div
                                key={i}
                                className="flex flex-col justify-between items-center bg-gray-100 p-2 rounded-md text-[12px]"
                            >
                                <p>{c.date}</p>
                                <img src={c.img} alt="" className="w-[50px] h-[50px]" />
                                <p>{c.point}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* post */}
            <YourPost />
        </section>
    );
};
