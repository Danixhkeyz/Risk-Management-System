import React, { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { createMitigation } from "../../services/riskService";
import { useLocation } from "react-router-dom";

export default function Mitigation({
  analysisResult,
  mitigationList,
  loading,
}) {
  useEffect(() => {
    if (!analysisResult) return;
    const loadMitigation = async () => {
      const response = await createMitigation(analysisResult.id, {
        riskLevel: analysisResult.riskLevel,
        riskStatus: analysisResult.status,
      });
      setMitigation(response);
    };
    loadMitigation();
  }, [analysisResult]);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Mitigation Actions
        </h1>
      </div>

      <div className="relative">
        <Search className="absolute top-3.5 left-4 w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="Search risks"
          className="w-full h-12 pl-12 pr-4 rounded-xl border-2 border-slate-300 focus:border-blue-100 outline-none"
        />
      </div>

      {loading && (
        <p className="my-auto text-lg text-slate-500 font-semibold">
          Loading...
        </p>
      )}

      <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-sm">
        <table className="min-w-full">
          <thead className="bg-slate-50 border-b border-slate-300">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Risk Title
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                Action Step
              </th>
            </tr>
          </thead>

          <tbody>
            {mitigationList.map((mitigations) => {
              return (
                <tr
                  className="border-b border-slate-300 hover:bg-slate-50"
                  key={mitigations.id}
                >
                  <td className="px-6 py-4 text-sm text-slate-700">
                    {mitigations.title}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-700">
                    {mitigations.mitigationPlan}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
