import { useRef, useState, useEffect } from "react";
import { tag } from "../content/content";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import { Link } from "react-router-dom";

export const TagSection = () => {
    const scrollRef = useRef(null);
    const [showLeft, setShowLeft] = useState(false);
    const [showRight, setShowRight] = useState(true);

    // scroll buttons
    const scroll = (direction) => {
        const { current } = scrollRef;
        if (!current) return;
        const scrollAmount = 200;

        if (direction === "left") {
            current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
        } else {
            current.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
    };

    // show/hide arrows based on scroll position
    useEffect(() => {
        const handleScroll = () => {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            setShowLeft(scrollLeft > 0);
            setShowRight(scrollLeft + clientWidth < scrollWidth - 10);
        };

        const ref = scrollRef.current;
        ref?.addEventListener("scroll", handleScroll);
        handleScroll(); // initial state
        return () => ref?.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <section className="lg:p-10 px-5 hidden lg:block mx-auto max-w-[1360px]">
            <div className="relative bg-gray-100 rounded-md flex items-center overflow-hidden cursor-pointer">

                {/* Left Arrow (hidden initially) */}
                {showLeft && (
                    <button
                        onClick={() => scroll("left")}
                        className="absolute left-2 z-10 p-2 bg-white/70 rounded-full shadow-md hover:bg-white transition"
                    >
                        <FaAngleLeft className="text-gray-700 text-lg" />
                    </button>
                )}

                {/* Tag list */}
                <div
                    ref={scrollRef}
                    className="flex items-center overflow-x-auto scrollbar-hide px-5 scroll-smooth"
                >
                    {tag.map((c, i) => (
                        <Link key={i} to={"/sport"}>
                            <div  className="relative mx-2 flex-shrink-0">
                                <div className="w-[145px] h-10 relative">
                                    <img
                                        src={c.img}
                                        alt={c.tag}
                                        className="w-full h-full rounded-md blur-[0.8px] object-cover object-center"
                                    />
                                    <h1 className="absolute top-2.5 left-12 text-white text-sm font-medium">
                                        {c.tag}
                                    </h1>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Right Arrow */}
                {showRight && (
                    <button
                        onClick={() => scroll("right")}
                        className="absolute right-2 z-10 p-2 bg-white/70 rounded-full shadow-md hover:bg-white transition"
                    >
                        <FaAngleRight className="text-gray-700 text-lg" />
                    </button>
                )}

                {/* Smoke effect on the right end */}
                <span style={{ background: "radial-gradient(100% 225% at 100% 50%, #F5F5F5 52.44%, rgba(245, 245, 245, 0.3827) 82.29%, rgba(245, 245, 245, 0) 100%)" }} className="absolute right-0 top-0 w-[120px] h-full bg-gradient-to-l from-white/90 via-white/40 to-transparent animate-smoke pointer-events-none"></span>
            </div>
        </section>
    );
};
