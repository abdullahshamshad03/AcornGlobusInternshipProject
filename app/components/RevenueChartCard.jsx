// components/RevenueChartCard.jsx
import Image from "next/image";
import SimpleBarChart from "./SimpleBarChart";
export default function RevenueChartCard() {
  
  return (
    <div className="bg-gray-100 rounded-3xl pt-4 cursor-pointer w-full max-w-[535px]">
      <div className="flex justify-between px-4 mb-4">
        <div className="flex gap-1">

          <Image src="/icon/dribbble.svg" alt="dribbble_icon" height={40} width={40} />
          <div className="flex flex-col">
            <div className="font-light text-gray-500">Platform value</div>
            <div className="flex gap-1">
              <div className="font-semibold text-black">Dribbble </div>
              <Image src="down.svg" alt="" width={12} height={12} />
            </div>
          </div>
        </div>
        <div className="flex rounded-full gap-1 bg-white text-black">
          <button className="px-4 text-lg text-white py-1 bg-black rounded-2xl">Revenue</button>
          <button className="px-4 bg-gray-100 rounded-2xl py-1 opacity-80">Leads</button>
          <button className="px-4 py-1 bg-gray-100 border-3 border-white rounded-2xl opacity-80">W/L</button>
        </div>
      </div>

      <div className="flex items-stretch gap-6">
  <div className="bg-pink-600 flex rounded-r-2xl rounded-b-2xl w-50">

    {/* LEFT: Vertical Label */}
    <div className="flex items-center justify-center px-2">
      <span className="
        text-white/70
        text-sm
        tracking-wide
        [writing-mode:vertical-rl]
        rotate-180
      ">
        Average Monthly
      </span>
    </div>

    {/* RIGHT: Content */}
    <div className="flex flex-col justify-center p-5 flex-1">
      <p className="text-sm">Revenue</p>
      <h2 className="text-lg font-bold">$18,552</h2>

      <div className="mt-2 text-sm">
        <p>Leads</p>
        <p className="font-semibold">
          373 <span className="text-gray-100 opacity-80">97/276</span>
        </p>
      </div>

      <div className="mt-2 text-sm">
        <p>Win / Lose</p>
        <p className="font-semibold">
          16% <span className="text-gray-100 opacity-80">51/318</span>
        </p>
      </div>
    </div>
  </div>

  <SimpleBarChart />
</div>
    </div>
  );
}
