// Dashboard.jsx

import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  BarChart3,
  Search,
  Bell,
} from "lucide-react";

export default function Dashboard() {
  // Dashboard Stats
  const stats = [
    {
      title: "Total Risks",
      value: "120",
      icon: ShieldAlert,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Critical Risks",
      value: "18",
      icon: AlertTriangle,
      color: "bg-red-100 text-red-600",
    },
    {
      title: "Mitigated Risks",
      value: "76",
      icon: ShieldCheck,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Reports",
      value: "24",
      icon: BarChart3,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  // Bar Chart Data
  const riskData = [
    { name: "Jan", risks: 12 },
    { name: "Feb", risks: 18 },
    { name: "Mar", risks: 10 },
    { name: "Apr", risks: 22 },
    { name: "May", risks: 15 },
    { name: "Jun", risks: 28 },
  ];

  // Pie Chart Data
  const severityData = [
    { name: "Low", value: 35 },
    { name: "Medium", value: 25 },
    { name: "High", value: 20 },
    { name: "Critical", value: 20 },
  ];

  const COLORS = ["#22C55E", "#FACC15", "#F97316", "#EF4444"];

  // Line Chart Data
  const mitigationTrend = [
    { month: "Jan", resolved: 5 },
    { month: "Feb", resolved: 8 },
    { month: "Mar", resolved: 12 },
    { month: "Apr", resolved: 15 },
    { month: "May", resolved: 18 },
    { month: "Jun", resolved: 24 },
  ];

  return (
    <>
      <div className="lg:block hidden">
        {/* Header */}
        <div className="bg-white flex justify-between items-center p-6">
          <button className="hidden text-blue-700 hover:text-blue-900 cursor-pointer"></button>
          <div className="bg-white w-6 h-6"></div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="search"
                className="border-2 border-slate-400 py-3 pl-9 pr-3 outline-none rounded-lg focus:border-blue-100"
              />
              <span className="text-slate-400 absolute left-3 top-3">
                <Search />
              </span>
            </div>
            <div className="relative">
              <Bell className="text-blue-700 hover:text-blue-900 cursor-pointer" />
              <span className="bg-red-600 absolute rounded-full w-5 h-5 text-center inline-block text-white font-semibold -top-2 left-2 text-[14px]">
                10
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>

          <p className="text-slate-500 mt-1">
            Overview of software risks and mitigation analytics.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={index}
                className="
                bg-white rounded-2xl p-5 border border-slate-200
                shadow-sm flex justify-between items-center
              "
              >
                <div>
                  <p className="text-sm text-slate-500">{stat.title}</p>

                  <h2 className="text-3xl font-bold text-slate-800 mt-2">
                    {stat.value}
                  </h2>
                </div>

                <div
                  className={`
                  w-14 h-14 rounded-xl flex items-center justify-center
                  ${stat.color}
                `}
                >
                  <Icon className="w-7 h-7" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Bar Chart */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-slate-800">
                Monthly Risk Detection
              </h2>

              <p className="text-sm text-slate-500">
                Risks identified over the last 6 months
              </p>
            </div>
          </div>

          {/* Pie Chart */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-slate-800">
                Risk Severity Distribution
              </h2>

              <p className="text-sm text-slate-500">
                Distribution of software risks by severity
              </p>
            </div>
          </div>
        </div>

        {/* Line Chart */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-slate-800">
              Mitigation Progress Trend
            </h2>

            <p className="text-sm text-slate-500">
              Number of successfully mitigated risks
            </p>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">
            Recent Risk Activities
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <p className="font-medium text-slate-700">SQL Injection Risk</p>

                <p className="text-sm text-slate-500">
                  Detected in Authentication Module
                </p>
              </div>

              <span
                className="
              bg-red-100 text-red-700
              px-3 py-1 rounded-full
              text-xs font-semibold
            "
              >
                Critical
              </span>
            </div>

            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <p className="font-medium text-slate-700">
                  Weak Password Policy
                </p>

                <p className="text-sm text-slate-500">
                  User security issue identified
                </p>
              </div>

              <span
                className="
              bg-yellow-100 text-yellow-700
              px-3 py-1 rounded-full
              text-xs font-semibold
            "
              >
                Medium
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
