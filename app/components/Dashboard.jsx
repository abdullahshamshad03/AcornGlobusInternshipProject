import RevenueHeader from "./components/RevenueHeader"
import StatsRow from "./components/StatsRow"

const Dashboard = () => {
  return (
    <div className="bg-gray-50 min-h-screen p-6">
      <div className="bg-gray-100 rounded-2xl p-6 space-y-6">
        <RevenueHeader />
        <StatsRow />
      </div>
    </div>
  );
};

export default Dashboard;
