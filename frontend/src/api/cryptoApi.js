import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api",
  timeout: 15000,
});

// Generic error handler
const handleResponse = async (promise) => {
  try {
    const res = await promise;
    return res.data;
  } catch (err) {
    if (err.response?.status === 429) {
      throw new Error("Rate limit exceeded. Please wait and retry.");
    }
    throw new Error("API request failed");
  }
};

export const getMarketChart = (coinId, days) =>
  handleResponse(API.get(`/market-chart/${coinId}/?days=${days}`));

export const getTopGainer = () =>
  handleResponse(API.get("/top-gainer/"));

export const getTopLoser = () =>
  handleResponse(API.get("/top-loser/"));
