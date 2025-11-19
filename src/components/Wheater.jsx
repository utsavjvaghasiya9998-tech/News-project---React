export const Wheater=()=>{
    return(<>
        <section className="px-4 md:px-10 py-6 max-w-[1360px] mx-auto">
            <div className="flex gap-10 justify-center items-center">
                {/* left side */}
                <div className="hidden md:block">
                    <img src="./weather/weather-widget.png" alt="whether" className="w-[570px] h-[370px]" />
                </div>
                {/* right side */}
                <div>
                    <div className="md:grid md:grid-cols-2 md:grid-rows-2 gap-4  ">
                        <img src="./weather/city-widget.png" alt="whether" className="md:h-[180px] md:w-[300px] max-md:w-[600px] max-md:h-[200px] "/>
                        <img src="./weather/city-widget1.png" alt="whether" className="h-[180px] w-[300px] hidden md:block"/>
                        <img src="./weather/city-widget2.png" alt="whether" className="h-[180px] w-[300px] hidden md:block"/>
                        <img src="./weather/city-widget.png" alt="whether" className="h-[180px] w-[300px] hidden md:block"/>
                    </div>
                </div>
            </div>
        </section>
    </>);
}