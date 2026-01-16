// components/PlatformListCard.jsx
import Image from "next/image";

const platforms = [
  { name: "Dribbble", value: "$227,459", percent: "43%", icon: "/icon/dribbble.svg" },
  { name: "Instagram", value: "$142,823", percent: "27%", icon: "/icon/instagram.svg" },
  { name: "Behance", value: "$89,935", percent: "11%", icon: "/icon/behance.svg" },
  { name: "Google", value: "$37,028", percent: "7%", icon: "/icon/google.svg" },
];

export default function PlatformListCard() {
  return (
    <div className="bg-gray-100 rounded-3xl w-75 p-4">
      <div className="flex justify-between items-center mb-4 mx-3">
        <div className="flex items-center gap-1">
            <Image src="/menu.svg" alt="" width={20} height={20} />
            <Image src="/down.svg" alt="" width={12} height={12} />
        </div>
        <button className="text-sm flex items-center shadow-[0_4px_0_#e5e7eb] hover:shadow-[0_3px_0_#e5e7eb] active:shadow-[0_1px_0_#e5e7eb] gap-1 border cursor-pointer border-gray-200 rounded-xl px-3 py-1.5 text-black">Filters <Image src="/filter.svg" width={18} height={18} alt="" /> </button>

        
      </div>

      <div className="space-y-3">
        {platforms.map((p, i) => (
          <div key={i} className="bg-white rounded-xl p-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image src={p.icon} width={24} height={24} alt={p.name} />
              <span className="text-sm text-gray-400 font-semibold">{p.name}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="font-semibold text-black">{p.value}</span>
              <span className="text-black font-light text-sm bg-gray-200 text-center rounded-full  py-0.5 w-10">{p.percent}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
