import api from "../utils/axios.js";

export const getRisk = async () => {
  const response = await api.get("/risk");
  return response.data;
};

export const createRisk = async (risk) => {
  const response = await api.post("/risk", risk);
  return response.data;
};

export const analyzeRisk = async (riskId, analyzeData) => {
  const response = await api.put(`risk/${riskId}/analyze`, analyzeData);
  return response.data;
};

export const createMitigation = async (riskId, mitigationData) => {
  const response = await api.post(
    `risk/${riskId}/mitigation-action`,
    mitigationData,
  );
  return response.data;
};

export const getAllMitigation = async (riskId) => {
  const resp = await api.get(`risk/${riskId}/mitigation-action`);

  return resp.data;
};
