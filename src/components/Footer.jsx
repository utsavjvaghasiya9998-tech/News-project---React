import { MdOutlineEmail } from "react-icons/md";
import { FooterApp } from "./FooterApp";
import { FaInstagram } from "react-icons/fa";

export const Footer = () => {
    return (<>
        <FooterApp />
        <section className="hidden sm:flex gap-5">
            <footer className="bg-gray-50 2xl:w-[1500px] w-[650px] rounded-r-3xl h-[400px] max-sm:w-[700px]">
                <div className="px-4 md:px-10 py-6 flex gap-10 justify-evenly">
                    <div className="w-[300px]">
                        <div className="flex gap-1.5 items-center">
                            <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                            <h1>Mega news</h1>
                        </div>
                        <p className="ft text-[12px] text-gray-400  overflow-hidden py-2">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas purus viverra accumsan in nisl nisi. Arcu cursus vitae congue mauris rhoncus aenean vel elit scelerisque. In egestas erat imperdiet sed euismod nisi porta lorem mollis. Morbi tristique senectus et netus. Mattis pellentesque id nibh tortor id aliquet lectus proin.
                        </p>
                        <div className="pt-5 mb-4">
                            <div className="flex gap-1.5 items-center">
                                <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                                <h1>Newsletters</h1>
                            </div>
                        </div>
                        <span className="bg-white rounded-lg py-1.5 px-2 mt-">
                            <input type="email" name="email" placeholder="Write your Email..." className="outline-0 text-sm" />
                            <MdOutlineEmail className="text-gray-900 inline-flex " />
                        </span>
                    </div>
                    <div >
                        <div className="flex gap-1.5 items-center">
                            <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                            <h1>Categories</h1>
                        </div>
                        <ul className="text-[12px] py-3 text-gray-600 space-y-1">
                            <li>Culture </li>
                            <li>Fashion </li>
                            <li>Featured </li>
                            <li>Food </li>
                            <li>Healthy Living </li>
                            <li>Technology </li>
                        </ul>
                        <div className="pt-5">
                            <div className="flex gap-1.5 items-center">
                                <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                                <h1>Social Network</h1>
                            </div>
                            <div className="mt-2">
                                <span className="flex items-center justify-center gap-2 bg-[#F45C9F] hover:bg-[#FF7563] p-2 cursor-pointer  rounded-2xl text-white">
                                    <FaInstagram className="inline-flex text-sm" />
                                    <p className="text-[12px]">InstaGram</p>
                                </span>
                            </div>
                        </div>
                    </div>

                </div>
                {/* copyright */}
                <div className="bg-gray-200 mt-9 flex justify-evenly items-center p-1 text-gray-500 rounded-r-xl ">
                    <p className="text-sm">privacy policy | terms & conditions</p>
                    <p className="text-sm">all copyright (c) 2022 reserved</p>
                </div>
            </footer>
            <div className="lg:grid grid-cols-2 gap-4 hidden">
                <div className="py-2">
                    <div className="flex gap-1.5 items-center mt-4">
                        <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                        <h1 className="space-y-2">New Comments</h1>
                    </div>
                    <div className="pt-5 space-y-4">
                        <div className="bg-gray-100 p-2 px-2 rounded-2xl ">
                            <h1>ellsmartx</h1>
                            <p className="line-clamp-1 text-[12px] text-gray-400">how nice does this look 😍 I feel it should be delicious, thank you
                            </p>
                        </div>
                        <div className="bg-gray-100 p-2 px-2 rounded-2xl ">
                            <h1>cassia</h1>
                            <p className="line-clamp-1 text-[12px] text-gray-400">Take a rest, i'll be cheer up you again in 2 next game go go go
                            </p>
                        </div>
                        <div className="bg-gray-100 p-2 px-2 rounded-2xl ">
                            <h1>amanda</h1>
                            <p className="line-clamp-1 text-[12px] text-gray-400">you were stunning today, jan! 💗 great match 👍🏽👍🏽
                            </p>
                        </div>
                        <div className="bg-gray-100 p-2 px-2 rounded-2xl ">
                            <h1>Denis Simonassi</h1>
                            <p className="line-clamp-1 text-[12px] text-gray-400">It was a great match today Janzi! You did great😉🇩🇪
                            </p>
                        </div>
                    </div>
                </div>
                <div>
                    <div className="flex gap-1.5 items-center mt-4">
                        <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                        <h1>Follow on Instagram</h1>
                    </div>
                    <div className="pt-9 pr-5">
                        <div className="grid grid-cols-3 gap-4">
                            <img src="./car/01.jpg" alt="car" className="rounded-md object-center w-[111px] h-[70px]" />
                            <img src="./abstract/02.jpg" alt="car" className="rounded-md object-center w-[111px] h-[70px]" />
                            <img src="./dance/03.jpg" alt="car" className="rounded-md object-center w-[111px] h-[70px]" />
                            <img src="./car/04.jpg" alt="car" className="rounded-md object-center w-[111px] h-[70px]" />
                            <img src="./car/05.jpg" alt="car" className="rounded-md object-center w-[111px] h-[70px]" />
                            <img src="./car/06.jpg" alt="car" className="rounded-md object-center w-[111px] h-[70px]" />
                            <img src="./music/07.jpg" alt="car" className="rounded-md object-center w-[111px] h-[70px]" />
                            <img src="./sport/05.jpg" alt="car" className="rounded-md object-center w-[111px] h-[70px]" />
                            <img src="./food/03.jpg" alt="car" className="rounded-md object-center w-[111px] h-[70px]" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>);
}