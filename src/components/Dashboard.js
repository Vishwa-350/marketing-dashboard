import React from "react";
import StatsCard from "./StatsCard";
import ChartSection from "./ChartSection";

function Dashboard() {
  return (
    <div className="dashboard">
      <div className="cards">
        <StatsCard title="Total Sales" value="₹50,000" />
        <StatsCard title="Leads" value="1,200" />
        <StatsCard title="Conversion Rate" value="12%" />
        <StatsCard title="Revenue" value="₹75,000" />
      </div>

      <ChartSection />
    </div>
  );
}

export default Dashboard;