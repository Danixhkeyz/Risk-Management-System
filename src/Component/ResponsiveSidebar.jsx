import {
  LayoutDashboard,
  ShieldAlert,
  Activity,
  ShieldCheck,
  BarChart3,
  Users,
  Settings,
  Bell,
  LogOut,
  Menu,
  Search,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function ResponsiveSidebar() {
  const menuItems = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/",
    },
    {
      title: "Risks",
      icon: ShieldAlert,
      path: "/riskslist",
    },
    {
      title: "Risk Analysis",
      icon: Activity,
      path: "/analysis",
    },
    {
      title: "Mitigation",
      icon: ShieldCheck,
      path: "/mitigation",
    },
    {
      title: "Reports",
      icon: BarChart3,
      path: "/reports",
    },
    {
      title: "Users",
      icon: Users,
      path: "/users",
    },
    {
      title: "Notifications",
      icon: Bell,
      path: "/notifications",
    },
    {
      title: "Settings",
      icon: Settings,
      path: "/settings",
    },
  ];

  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        ></div>
      )}

      <div className="lg:hidden block">
        {/* Header */}
        <div className="bg-white flex justify-between items-center p-6">
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden text-blue-700 hover:text-blue-900 cursor-pointer"
          >
            <Menu />
          </button>
          <div className="bg-white w-6 h-6"></div>

          {/* Input field */}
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

            {/* Notification field */}
            <div className="relative">
              <Bell className="text-blue-700 hover:text-blue-900 cursor-pointer" />
              <span className="bg-red-600 absolute rounded-full w-5 h-5 text-center inline-block text-white font-semibold -top-2 left-2 text-[14px]">
                10
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <aside
        className={`fixed top-0 z-50 w-64 h-screen bg-slate-900 border-r border-slate-800 transform transition-transform durantion-300 ease-in-out ${open ? "translate-x-0 " : "-translate-x-full"}`}
      >
        {/* Navigation Header */}
        <div className="h-20 border-b border-slate-800 flex items-center px-6">
          <div>
            <h1 className="text-xl font-bold text-white">RiskGuard</h1>

            <p className="text-xs text-slate-400">Risk Management System</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={index}
                to={item.path}
                className={({ isActive }) =>
                  `
                flex items-center gap-3 px-4 py-3 rounded-xl
                transition-all duration-200
                ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }
                `
                }
              >
                <Icon className="w-5 h-5" />

                <span className="text-sm font-medium">{item.title}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Navigaton Footer */}
        <div className="border-t border-slate-800 p-4">
          <button
            className="
            w-full flex items-center gap-3 px-4 py-3
            rounded-xl text-slate-300
            hover:bg-red-500 hover:text-white
            transition-all duration-200
          "
          >
            <LogOut className="w-5 h-5" />

            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
