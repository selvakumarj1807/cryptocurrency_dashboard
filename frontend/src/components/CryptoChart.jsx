import { useEffect, useState, useCallback } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { getMarketChart } from "../api/cryptoApi";

export default function CryptoChart() {
  const [days, setDays] = useState(7);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchData = useCallback(() => {
    setLoading(true);
    setError("");

    getMarketChart("bitcoin", days)
      .then((res) => {
        if (!Array.isArray(res?.prices) || !Array.isArray(res?.total_volumes)) {
          throw new Error("Invalid response format");
        }

        const formatted = res.prices.map((p, i) => ({
          date: new Date(p[0]).toLocaleDateString(),
          price: p[1],
          volume: res.total_volumes[i]?.[1] || 0,
        }));

        setData(formatted);
      })
      .catch((err) => {
        setError(err.message);
        setData([]);
      })
      .finally(() => setLoading(false));
  }, [days]);

  useEffect(() => {
    fetchData();

    // Optional: auto refresh every 60 seconds (rate-limit safe due to backend cache)
    const interval = setInterval(fetchData, 60000);
    return () => clearInterval(interval);
  }, [fetchData]);

  return (
    <div className="card">
      <h2>Bitcoin Price & Volume</h2>

      <select value={days} onChange={(e) => setDays(Number(e.target.value))}>
        <option value={7}>7 Days</option>
        <option value={14}>14 Days</option>
        <option value={30}>30 Days</option>
      </select>

      {loading && <p className="info">Loading chart...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && data.length > 0 && (
        <>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line dataKey="price" stroke="#4f46e5" dot={false} />
            </LineChart>
          </ResponsiveContainer>

          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={data}>
              <Tooltip />
              <Bar dataKey="volume" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </>
      )}
    </div>
  );
}
