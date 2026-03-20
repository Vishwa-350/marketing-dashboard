import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const lineData = [
  { name: "Jan", sales: 400 },
  { name: "Feb", sales: 800 },
  { name: "Mar", sales: 600 },
  { name: "Apr", sales: 1200 },
  { name: "May", sales: 900 },
];

const barData = [
  { name: "Facebook", leads: 400 },
  { name: "Google", leads: 700 },
  { name: "Instagram", leads: 500 },
];

const pieData = [
  { name: "SEO", value: 400 },
  { name: "Ads", value: 300 },
  { name: "Social", value: 300 },
];

const COLORS = ["#4f46e5", "#22c55e", "#f59e0b"];

function ChartSection() {
  return (
    <div className="chart">
      <h3>Analytics Overview</h3>

      <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
        
        {/* Line Chart */}
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={lineData}>
            <CartesianGrid stroke="#eee" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="sales" stroke="#4f46e5" />
          </LineChart>
        </ResponsiveContainer>

        {/* Bar Chart */}
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={barData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="leads" fill="#22c55e" />
          </BarChart>
        </ResponsiveContainer>

        {/* Pie Chart */}
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie data={pieData} dataKey="value" outerRadius={80}>
              {pieData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

      </div>
    </div>
  );
}

export default ChartSection;