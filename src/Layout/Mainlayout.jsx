import React, { useEffect, useState } from "react";
import Dashboard from "../Pages/Dashboard";
import Mitigation from "../Pages/Mitigation";
import RiskAnalysis from "../Pages/AnalyzeRisk/Riskanalysis";
import User from "../Pages/User";
import Notification from "../Pages/Notification";
import Report from "../Pages/Report";
import Settings from "../Pages/Settings";
import { Routes, Route } from "react-router-dom";
import Sidebar from "../Component/Sidebar";
import ResponsiveSidebar from "../Component/ResponsiveSidebar";
import RiskMainlayout from "./RiskMainlayout";
import toast from "react-hot-toast";
import { analyzeRisk, createRisk, getRisk } from "../../services/riskService";
import AddRisk from "../Pages/Risk/AddRisk";

export default function Mainlayout() {
  const [risks, setRisks] = useState([]);
  const [analysisResult, setAnalysis] = useState({});
  const [loading, setLoading] = useState(true);

  const [result, setResult] = useState({
    riskId: risks.id,
    riskLevel: risks.riskLevel,
    riskStatus: risks.status,
  });

  /* Fetch all thne data from the server to the risk list table */
  useEffect(() => {
    try {
      /* Fenntch risks */
      const fetchRisks = async () => {
        const data = await getRisk();
        setRisks(data);
      };
      fetchRisks();
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }, []);

  /* Create new risk */
  const handlecreateRisk = async (newRisk) => {
    try {
      setLoading(true);
      const riskData = await createRisk(newRisk);
      setRisks((preRisks) => [...preRisks, riskData]);
      toast.success("New risk is added");
    } catch (err) {
      toast.error("An error occured");
    } finally {
      setLoading(false);
    }
  };

  /* Handle Risk Analysis */
  const handleCreateRiskAnalysis = async (riskId, risk) => {
    try {
      setLoading(true);
      const result = await analyzeRisk(riskId, risk);
      setAnalysis({ ...result, riskId });
      return result;
    } catch (err) {
      console.log(err);
      toast.error("An error occured");
    } finally {
      setLoading(false);
    }
  };

  /* Handle Mitigation Action */
  const mitigationActionResult = () => {
    navigate("/mitigation", result);
  };

  /* Delete risk */
  const handleRiskDelete = (risk) => {
    if (!confirm(`Are you sure you want to delete ${risk.title}`)) return;
    try {
      setRisks((previousRisk) => previousRisk.filter((p) => p.id !== risk.id));
      toast.success("Risk is deleted successfully");
    } catch (err) {
      toast.error("An error occured");
    } finally {
    }
  };

  return (
    <div>
      {/* Sidebar */}
      <Sidebar />
      {/* Responsivebar */}
      <ResponsiveSidebar />
      {/* Main Content */}
      <main className="lg:ml-64 overflow-y-auto">
        <Routes>
          <Route path="/" element={<Dashboard />} />

          <Route
            path="/riskslist"
            element={
              <RiskMainlayout
                riskList={risks}
                onRiskDelete={handleRiskDelete}
                riskListId={(risk) => setSelectedRisk(risk)}
              />
            }
          />

          <Route
            path="/risk"
            element={<AddRisk onRiskSubmit={handlecreateRisk} />}
          />

          <Route
            path="/analysis/:id"
            element={
              <RiskAnalysis
                analysisResult={analysisResult}
                addAnalysis={handleCreateRiskAnalysis}
                loading={loading}
              />
            }
          />

          <Route
            path="/mitigation"
            element={
              <Mitigation
                mitigationList={risks}
                loading={loading}
                analysisResult={analysisResult}
              />
            }
          />

          <Route path="/reports" element={<Report />} />

          <Route path="/users" element={<User />} />

          <Route path="/notifications" element={<Notification />} />

          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
}
