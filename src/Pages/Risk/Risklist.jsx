import { Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Risklist({ riskList, onRiskEdit, onRiskDelete }) {
  const navigate = useNavigate();
  if (riskList < 1) {
    return (
      <p className="text-center text-2xl text-slate-500 font-semibold">
        No Risk Data is Found
      </p>
    );
  }
  return (
    <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-sm">
      <table className="min-w-full">
        <thead className="bg-slate-50 border-b border-slate-300">
          <tr>
            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
              Title
            </th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
              Category
            </th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
              Severity
            </th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
              Status
            </th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
              Date Created
            </th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {riskList.map((risk) => {
            return (
              <tr
                className="border-b border-slate-300 hover:bg-slate-50"
                key={risk.id}
                onClick={() => navigate(`/analysis/${risk.id}`)}
              >
                <td className="px-6 py-4 text-sm text-slate-700">
                  {risk.title}
                </td>

                <td className="px-6 py-4 text-sm text-slate-700">
                  {risk.category}
                </td>

                <td className="px-6 py-4 text-sm text-slate-700">
                  {risk.severity}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`${risk.status === "Pending" ? "text-slate-700" : "bg-green-100 text-green-700"}  px-3 py-1 rounded-full text-xs font-semibold`}
                  >
                    {risk.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  {risk.createdAt}
                </td>

                <td className="px-6 py-4 flex items-center gap-3">
                  <button
                    className="text-blue-600 hover:text-blue-700 cursor-pointer"
                    onClick={() => {
                      onRiskEdit(risk);
                    }}
                  >
                    <Pencil className="w-5 h-5" />
                  </button>

                  <button
                    className="text-red-500 hover:text-red-600 cursor-pointer"
                    onClick={() => {
                      onRiskDelete(risk);
                    }}
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
