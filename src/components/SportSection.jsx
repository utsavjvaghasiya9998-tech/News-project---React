export const SportSection = () => {
    return (<>
        <section className="w-full">
            <div
                className="
      bg-[url('/sport/image-background.png')] bg-no-repeat bg-cover
      flex items-center justify-center 
      h-[600px]  max-md:h-[350px]  md:h-[300px] xl:h-[350px]
    "
            >
                <div className="flex justify-center items-center md:space-x-10">
                    {/* Show only the last image on mobile, others appear from md+ */}
                    <img
                        src="/sport/calendar.png"
                        alt="Calendar"
                        className="md:hidden lg:block w-50 lg:w-40 xl:w-55"
                    />
                    <img
                        src="/sport/club-table.png"
                        alt="Club Table"
                        className="hidden lg:block w-52 lg:w-70 xl:w-90"
                    />
                    <img
                        src="/sport/competition.png"
                        alt="Competition"
                        className="hidden md:block w-50 sm:w-58 md:w-59 lg:w-54 xl:w-70"
                    />
                </div>
            </div>
        </section>


    </>);
}