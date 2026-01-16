// App.jsx
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ChartsSection from "./components/ChartsSection";
import SalesTable from "./components/SalesTable"
import Users from "./components/Users"
import Timeframe from "./components/Timeframe"
import RevenueHeader from "./components/RevenueHeader"
import DashboardStats from "./components/DashboardStats"

export default function App() {
  return (
    <div className="flex min-h-screen shadow-2xl bg-white">

      <Sidebar />
      <div className="flex-1">
        <Header />
        <main className="p-4 space-y-4">
          <Users />
          <Timeframe />
          <RevenueHeader />
          <div className="flex gap-4">
          <DashboardStats />
          <ChartsSection />

          </div>
          <SalesTable />
        </main>
      </div>
    </div>
  );
}

