import React from 'react'

const StatCard = ({ title, value, subtitle, dark }) => {
  return (
    <div
      className={`p-4 rounded-xl min-w-37.5 ${
        dark ? "bg-black text-white" : "bg-white border"
      }`}
    >
      <p className="text-sm text-gray-400">{title}</p>
      <h3 className="text-xl font-semibold">{value}</h3>
      {subtitle && <p className="text-xs mt-1 text-gray-400">{subtitle}</p>}
    </div>
  );
};

export default StatCard