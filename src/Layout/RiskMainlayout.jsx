import { useState } from "react";
import Risklist from "../Pages/Risk/Risklist";
import { PlusCircle, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useIssueFilters } from "../hooks/useIssuesFilters";
import { useApp } from "../context/AppContext";
export default function RiskMainlayout({
  riskList,
  onRiskEdit,
  onRiskDelete,
  riskListId,
}) {
  const { issues, projects, users } = useApp();
  const [, setLocation] = useLocation();
  const {
    filters,
    updateFilter,
    clearFilters,
    sortBy,
    sortOrder,
    updateSort,
    currentPage,
    setCurrentPage,
    pageSize,
    paginatedIssues,
  } = useIssueFilters(issues);
  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Risks</h1>

          <p className="text-slate-500 mt-1">
            Manage identified software risks.
          </p>
        </div>
        <Link to="/risk">
          <button className="bg-blue-700 hover:bg-blue-900 text-white px-5 py-3 rounded-xl flex items-center gap-2 cursor-pointer">
            <PlusCircle className="w-5 h-5" />
            Add Risk
          </button>
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
        <div>
          <h4 className="text-white">Risk List</h4>
          <div className="relative">
            <Search className="absolute top-3.5 left-4 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search risks"
              className="w-full h-12 pl-12 pr-4 rounded-xl border-2 border-slate-300 focus:border-blue-100 outline-none"
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search
            </label>
            <input
              type="text"
              placeholder="Search issues..."
              value={filters.search}
              onChange={(e) => updateFilter("search", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              value={filters.status}
              onChange={(e) => updateFilter("status", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">All Status</option>
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>

          {/* Priority Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Priority
            </label>
            <select
              value={filters.priority}
              onChange={(e) => updateFilter("priority", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">All Priority</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          {/* Severity Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Severity
            </label>
            <select
              value={filters.severity}
              onChange={(e) => updateFilter("severity", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">All Severity</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          {/* Clear Filters */}
          <div className="flex items-end">
            <button
              onClick={clearFilters}
              className="w-full px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm font-medium"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      <Risklist
        riskList={riskList}
        onRiskEdit={onRiskEdit}
        onRiskDelete={onRiskDelete}
        riskListId={riskListId}
      />
    </div>
  );
}
