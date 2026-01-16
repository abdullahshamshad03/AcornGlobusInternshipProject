// components/ReferrerBarCard.jsx
import Image from "next/image";

const bars = [
    { icon: "/icon/behance.svg", height: "h-26", striped: true },
    { icon: "/icon/dribbble.svg", height: "h-36" },
    { icon: "/icon/google.svg", height: "h-20" },
    { icon: "/icon/instagram.svg", height: "h-16" },
    { icon: "/icon/bag.svg", height: "h-30", striped: true },
];

const striped =
  "bg-[linear-gradient(135deg,rgba(0,0,0,0.06)_25%,transparent_25%,transparent_50%,rgba(0,0,0,0.06)_50%,rgba(0,0,0,0.06)_75%,transparent_75%,transparent)] bg-[length:8px_8px]";


export default function ReferrerBarCard() {
    return (
        <div className="bg-gray-100 flex flex-col justify-between rounded-3xl p-4 w-75">
            <div className="flex justify-between items-center mb-4 mx-3">
                <div className="flex items-center gap-1">
                    <Image src="/bargraph.svg" alt="" width={20} height={20} />
                    <Image src="/down.svg" alt="" width={12} height={12} />
                </div>
                <button className="text-sm flex items-center shadow-[0_4px_0_#e5e7eb] hover:shadow-[0_3px_0_#e5e7eb] active:shadow-[0_1px_0_#e5e7eb] gap-1 border cursor-pointer border-gray-200 rounded-xl px-3 py-1.5 text-black">Filters <Image src="/filter.svg" width={18} height={18} alt="" /> </button>
            </div>

            <div className="flex items-end justify-center gap-2 ">
                {bars.map((bar, index) =>(
                    <div key={index}>
                        <div className={`${bar.height} ${bar.striped ? striped:""} flex rounded-lg items-start justify-center w-11 py-2.5 bg-white`}>
                            <Image src={bar.icon} alt="" height={20} width={20} />
                        </div>
                    </div>
                ))}
            </div>

            <div className="my-3 flex flex-col">
                <p className="text-gray-500">Deals amount</p>
                <div className="flex items-center gap-1">
                    <p className="text-black font-bold "> by referrer category  </p>
                    <Image src="/down.svg" alt="" width={12} height={12} />
                </div>

            </div>
            </div>
        

    );
}
