import Image from "next/image";

const StatsRow = () => {
  const stats = [
    { name: "Armin", value: "$209,633", percent: "39.63%" },
    { name: "Mikasa", value: "$156,841", percent: "29.65%" },
    { name: "Eren", value: "$117,115", percent: "22.14%" },
    { name: "Other", value: "$45,386", percent: "8.58%" },
  ];

  return (
    <div className="flex items-center justify-between bg-white p-3 rounded-xl border">
      {stats.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
          <div>
            <p className="text-sm font-medium">{item.value}</p>
            <p className="text-xs text-gray-400">{item.percent}</p>
          </div>
        </div>
      ))}

      <button className="bg-black text-white px-4 py-2 rounded-full text-sm">
        Details
      </button>
    </div>
  );
};

export default StatsRow;
