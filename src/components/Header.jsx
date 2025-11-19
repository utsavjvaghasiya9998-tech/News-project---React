
import '../App.css'
import { LeftNavbar } from "./LeftNavbar";
import { RightNavbar } from "./RightNavbar";
export const Header = () => {
    return (<div className='max-md:shadow-sm max-md:h-40 max-sm:h-20'>
        {/* Navbar Start */}
        <nav className="sm:p-1 md:flex md:justify-between lg:max-w-[1400px] lg:m-auto md:p-6 items-center w-full relative text-[13px] ">
            {/* left side navbar */}
            <LeftNavbar/>
            {/* right side nav */}
            <RightNavbar/>
        </nav>
    </div>);
}