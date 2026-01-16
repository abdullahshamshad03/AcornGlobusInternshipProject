// components/DashboardStats.jsx
import PlatformListCard from "./PlatformListCard";
import ReferrerBarCard from "./ReferrerBarCard";
import RevenueChartCard from "./RevenueChartCard"

export default function DashboardStats() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-2 gap-2 max-w-[53%]">
        <PlatformListCard />
        <ReferrerBarCard />
      </div>

      <RevenueChartCard />

    </div>
  );
}
