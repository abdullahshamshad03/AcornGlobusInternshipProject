import Image from "next/image";

const RevenueHeader = () => {
    const cards = [
        { title: "Deals", value: "256", number: "5" },
        { title: "Value", value: "538k", number: "7.9%" },
        { title: "Win rate", value: "44%", number: "1.2%" },
    ];
    return (
        <div className="flex justify-between mx-4">

            {/* Revenue Section */}
            <div className="space-y-3">
                <p className="text-black text-2xl font-bold">Revenue</p>

                <div className="flex items-center gap-3">
                    <h2 className="text-4xl font-bold text-black">
                        $528,976<span className="text-gray-300">.82</span>
                    </h2>

                    <span className="bg-pink-600 text-white px-2 py-1 rounded-full text-sm">
                        ▲ 7.9%
                    </span>

                    <span className="bg-pink-600 text-white px-2 py-1 rounded-full text-sm">
                        $27,335<span className="text-gray-200">.09</span>
                    </span>
                </div>

                <div className="flex items-center gap-1 text-sm text-gray-600 font-semibold">
                    <span>vs prev. $501,641.73 · Jun 1 – Aug 31, 2023</span>
                    <Image src="/down.svg" width={13} height={13} alt="down" />
                </div>
            </div>

            {/* Cards Section */}
            <div className="flex gap-4">

                {/* Light Card */}
                <div className="flex flex-col justify-between h-30 w-40 p-4 bg-white border border-gray-300 rounded-3xl shadow-[0px_5px_0px_0px_rgba(0,0,0,0.2)]">
                    <p className="text-gray-400 text-sm">Top sales</p>

                    <h4 className="text-black text-xl font-bold">72</h4>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="relative w-7 h-7 rounded-full overflow-hidden">
                                <Image src="/dp/dp3.webp" fill className="object-cover" alt="Mikasa" />
                            </div>
                            <p className="text-sm text-black">Mikasa</p>
                        </div>

                        <div className="bg-gray-200 p-1 rounded-lg">
                            <Image src="/right.svg" width={10} height={10} alt="arrow" />
                        </div>
                    </div>
                </div>

                {/* Dark Card */}
                <div className="flex flex-col justify-between h-30 w-40 p-4 bg-black rounded-3xl shadow-[0px_5px_0px_0px_rgba(0,0,0,0.2)]">
                    <p className="text-gray-400 text-sm">Best deal</p>

                    <h4 className="text-white text-xl font-bold">$42,300</h4>

                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-300">Rolf Inc.</p>

                        <div className="bg-white p-1 rounded-lg">
                            <Image src="/right.svg" width={10} height={10} alt="arrow" />
                        </div>
                    </div>
                </div>

                
                    {/* <div className="group bg-white shadow-gray-300 ring-2 w-20 p-4 rounded-3xl flex flex-col items-center justify-center hover:ring-pink-600 transition-all duration-300 cursor-pointer ">
                <h5 className="text-black">Deals</h5>
                <div className="p-1.5 bg-gray-300 rounded-2xl group-hover:bg-pink-600 transition duration-300">
                    <p className="text-sm group-hover:text-white">528k</p>
                </div>
                <div>


                </div>
            </div> */}

                    <div className="flex items-center gap-3">
                        {cards.map((card, index) => (
                            <div key={index} className="group bg-white shadow-gray-300 ring-2 p-4 rounded-3xl flex flex-col w-25 space-y-2 items-center justify-center px-5 shadow-lg h-30 hover:ring-pink-600 transition-all duration-300 cursor-pointer ">
                                <h5 className="text-black">{card.title}</h5>
                                <div className="p-1.5 bg-gray-300 rounded-2xl group-hover:bg-pink-600 transition duration-300">
                                    <p className="text-sm group-hover:text-white">{card.value}</p>
                                </div>
                                <div className="flex items-center gap-1">
                                    <div className="relative overflow-hidden h-3 w-3">
                                    <Image src="/up.svg" alt="" className="object-cover" fill  />
                                    </div>
                                    <span className="text-black text-sm">{card.number}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        
    );
};

export default RevenueHeader;
