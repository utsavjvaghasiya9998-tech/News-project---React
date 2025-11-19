import { MdOutlineMailOutline, MdOutlinePhoneIphone } from "react-icons/md";
import Breadcrumbs from "../components/Breadcrumbs";
import { TbDeviceLandlinePhone } from "react-icons/tb";
import { FaLocationCrosshairs } from "react-icons/fa6";
import { IoIosTime } from "react-icons/io";

export const About = () => {
    const icon = [
        { icon: <MdOutlineMailOutline />, con: "Email : Management@mega.news" }, { icon: <MdOutlinePhoneIphone />, con: "Phone number : +1(234) 567-8910" },
        { icon: <TbDeviceLandlinePhone />, con: "fax : +1(234) 567-8910" }, { icon: <FaLocationCrosshairs />, con: "Address : 1234 Foxrun St.New Lenox, IL 123456" },
    ];
    const Team = [
        { img: "./avatar/13.jpg", type: "Designer", Header: "Behzad Pashaei" },
        { img: "./avatar/04.jpg", type: "Programmer", Header: "Cassie Evans" },
        { img: "./avatar/01.jpg", type: "Marketing", Header: "Louis Hoebregts" },
        { img: "./avatar/03.jpg", type: "Administrative", Header: "Patrica" },
        { img: "./avatar/06.jpg", type: "CEO", Header: "James Hoebregts" },
        { img: "./avatar/10.jpg", type: "Financial", Header: "Jon Kantner" },
    ];
    return (<>
        <section className="max-sm:mb-10">
            <div className="p-3 md:px-10 max-w-[1360px] mx-auto">
                <div className="my-2">
                    <Breadcrumbs />
                </div>
                <div className="bg-gray-100 rounded-md w-full my-5 p-4">
                    <h1 className="text-[30px]">We pay attention to your needs and do the best design.</h1>
                    <div className="grid lg:grid-cols-2 grid-cols-1 justify-between items-center py-2 gap-4">
                        <p className="text-justify">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas purus viverra accumsan in nisl nisi. Arcu cursus vitae congue mauris rhoncus aenean vel elit scelerisque. In egestas erat imperdiet sed euismod nisi porta lorem mollis. Morbi tristique senectus et netus. Mattis pellentesque id nibh tortor id aliquet lectus proin. Sapien faucibus et molestie ac feugiat sed lectus vestibulum. Ullamcorper velit sed ullamcorper morbi tincidunt ornare massa eget. Dictum varius duis at consectetur lorem. Nisi vitae suscipit tellus mauris a diam maecenas sed enim. Velit ut tortor pretium viverra suspendisse potenti nullam. Et molestie ac feugiat sed lectus. Non nisi est sit amet facilisis magna. Dignissim diam quis enim lobortis scelerisque fermentum. Odio ut enim blandit volutpat maecenas volutpat. Ornare lectus sit amet est placerat in egestas erat.</p>
                        <img src="./video.png" alt="" />
                    </div>
                </div>
            </div>
            {/* map */}
            <div className="my-2 flex gap-4 max-lg:flex-col">
                <div className="lg:bg-gray-50  lg:w-[50%] rounded-r-3xl rounded-md ">
                    <div className="lg:pl-10 mx-auto h-64 ">
                        <img src="./map/01.jpg" alt="map" className="h-full w-full object-cover rounded-md p-4" />

                    </div>
                </div>
                <div className="pl-10">
                    <div className="flex gap-1.5 items-center">
                        <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                        <h1>Mega news information</h1>
                    </div>
                    <div className=" border-l-4  border-gray-200 my-2">
                        <ul className="flex flex-col space-y-2 ml-5 text-lg py-2">
                            {
                                icon.map((c, i) => {
                                    return <li key={i} className="text-gray-500 flex gap-1 justify-between items-center">
                                        <div className="flex items-center gap-2">
                                            <p>{c.icon}</p>
                                            <p>{c.con}</p>
                                        </div>
                                    </li>
                                })
                            }
                        </ul>
                    </div>
                    <div className="bg-gray-100 px-4 sm:w-1/2 py-2 my-4  mb-20 rounded-md flex items-center justify-start gap-2">
                        <span className="text-gray-500"><IoIosTime /></span>
                        <p>Responding 24 hours a day, 7 days a week</p>
                    </div>
                </div>

            </div>
            {/* Mega Team */}
            <div className="p-3 md:px-10 max-w-[1360px] mx-auto mb-5">
                <div className="flex gap-1.5 items-center">
                    <span className="w-1 h-2.5 rounded-xl bg-[#F81539]"></span>
                    <h1>Mega news information</h1>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-6 justify-between items-center gap-4 py-4">
                    {
                        Team.map((c, i) => {
                            return (<div  key={i} className=" rounded-md shadow-[0_0_32px_0_#00000012] flex flex-col justify-center items-center p-2 space-y-4">
                                <img src={c.img} alt="avaatr" className="object-cover rounded-md w-25 h-25 mt-3" />
                                <p className="text-gray-500">{c.type}</p>
                                <button className="bg-gray-100 p-3 px-5 rounded-md font-bold">{c.Header}</button>
                            </div>);
                        })
                    }
                </div>
            </div>
        </section>
    </>);
}