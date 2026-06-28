import { useState } from "react";
import AddRiskanalysis from "./AddRiskanalysis";
import AnalysisResult from "./AnalysisResult";
import { useParams } from "react-router-dom";

export default function RiskAnalysis({ addAnalysis, analysisResult, loading }) {
  const [steps, setSteps] = useState(1);
  const [result, setResult] = useState(null);
  const stepsCount = [
    {
      id: 1,
      stepNo: 1,
      stepTitle: "Risk Analysis",
    },
    {
      id: 2,
      stepNo: 2,
      stepTitle: "Analysis Result",
    },
  ];

  const { id } = useParams();

  const handleAnalysisSubmit = async (data) => {
    const response = await addAnalysis(id, data);
    setResult(response);
    setSteps(2);
  };

  if (loading) {
    return (
      <p className="my-auto text-lg text-slate-500 font-semibold">
        Analyzing risk...
      </p>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Risk Analysis</h1>

        <p className="text-slate-500 mt-1">
          Analyze software risks and generate mitigation recommendations.
        </p>
      </div>

      {/* STEP INDICATOR */}
      <div className="flex justify-between mx-90 mb-6">
        {stepsCount.map((count) => (
          <ul key={count.id} className="flex flex-col items-center">
            <li
              className={`rounded-full p-3 w-8 h-8 flex items-center justify-center font-semibold
              ${steps >= count.stepNo ? "bg-blue-700 text-white font-semibold" : "border-2 border-gray-500 text-gray-500 font-semi"}`}
            >
              {count.stepNo}
            </li>
            <li
              className={`p-3 text-sm flex items-center justify-center font-semibold
              ${steps >= count.stepNo ? "text-blue-700 font-semibold" : " text-gray-500 font-semi"}`}
            >
              {count.stepTitle}
            </li>
          </ul>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        {steps === 1 && <AddRiskanalysis onNext={handleAnalysisSubmit} />}
        {steps === 2 && (
          <AnalysisResult analyzeRisk={result} back={() => setSteps(1)} />
        )}
      </div>
    </div>
  );
}
