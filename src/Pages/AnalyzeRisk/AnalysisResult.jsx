import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

export default function AnalysisResult({ analyzeRisk, back }) {
  const navigate = useNavigate();

  const mitigationActionResult = () => {
    navigate("/mitigation");
  };

  if (!analyzeRisk) {
    return (
      <p className="my-auto text-lg text-slate-500 font-semibold">
        Analyzing risk...
      </p>
    );
  }

  return (
    <>
      <div className="bg-white space-y-6 p-6 mb-1">
        <h1 className="text-2xl font-bold">Analysis Result</h1>
        <p className="text-sm font-semibold">Risk {">"} Analysis Result</p>
        <h1 className="font-bold text-2xl">Risk: Inexperienced Developers</h1>
      </div>

      <div className="bg-white space-y-6 p-6">
        <div>
          <div className="flex space-x-6 justify-center">
            <div className="bg-white p-10 space-y-6 border-2 border-gray-400 rounded-xl text-center">
              <h2
                className={`text-lg font-bold ${analyzeRisk.riskLevel == "LOW" ? "text-blue-600" : analyzeRisk.riskLevel == "MEDIUM" ? "text-yellow-700" : "text-red-600"}`}
              >
                Risk Score
              </h2>
              <h2
                className={`text-lg font-bold ${analyzeRisk.riskLevel == "LOW" ? "text-blue-600" : analyzeRisk.riskLevel == "MEDIUM" ? "text-yellow-700" : "text-red-600"}`}
              >
                {analyzeRisk.riskLevel}
              </h2>
            </div>
            <div className="bg-white p-10 space-y-6 border-2 border-gray-400 rounded-xl text-center">
              <h2
                className={`text-lg font-bold ${analyzeRisk.severity <= 2 ? "text-blue-600" : analyzeRisk.severity <= 4 ? "text-yellow-700" : "text-red-600"}`}
              >
                Risk Level
              </h2>
              <h2
                className={`text-lg font-bold ${analyzeRisk.severity <= 2 ? "text-blue-600" : analyzeRisk.severity <= 4 ? "text-yellow-700" : "text-red-600"}`}
              >
                {analyzeRisk.severity}
              </h2>
            </div>
          </div>
        </div>
      </div>

      <div className="border-2 border-gray-400 p-6 rounded-xl space-y-6">
        <h3 className="text-xl font-bold">Analysis Summary</h3>
        <p>Based on the provided parameters, the risk has been analyzed.</p>
        <p>
          The risk level is{" "}
          <span className="font-bold">{analyzeRisk.riskLevel}</span>
        </p>
      </div>
      <div className="flex gap-5 justify-end">
        <button
          className="border-3 border-gray-400 hover:border-gray-600 text-gray-400 hover:text-gray-600 px-6 py-3 rounded-xl font-semibold duration-300 ease-in-out cursor-pointer"
          onClick={back}
        >
          Back
        </button>
        <button
          className=" bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold duration-300 ease-in-out cursor-pointer"
          onClick={mitigationActionResult}
        >
          View Recommendations
        </button>
      </div>
    </>
  );
}
