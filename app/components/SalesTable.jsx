import React from 'react'

const SalesTable = () => {
    const rows = [
  { name: "Armin A.", revenue: "$209,633", deals: 41 },
  { name: "Mikasa A.", revenue: "$156,841", deals: 54 },
  { name: "Eren Y.", revenue: "$117,115", deals: 22 },
];
  return (
    <div className="bg-white rounded-xl shadow overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-3">Sales Rep</th>
            <th className="p-3">Revenue</th>
            <th className="p-3">Deals</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name} className="border-t">
              <td className="p-3">{r.name}</td>
              <td className="p-3">{r.revenue}</td>
              <td className="p-3">{r.deals}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SalesTable