import React from 'react'

const Sidebar = () => {
  return (
<aside className="hidden md:block w-64 bg-[#f8f9ee] p-4">
<h1 className="text-xl font-bold mb-6">Codename</h1>
<nav className="space-y-3 text-gray-600">
<p className="font-medium">Dashboard</p>
<p>Sales</p>
<p>Reports</p>
<p>Analytics</p>
<p>Settings</p>
</nav>
</aside>
);
}

export default Sidebar