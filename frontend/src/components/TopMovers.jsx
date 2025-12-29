import { useEffect, useState } from "react";
import { getTopGainer, getTopLoser } from "../api/cryptoApi";

export default function TopMovers() {
  const [gainer, setGainer] = useState(null);
  const [loser, setLoser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getTopGainer(), getTopLoser()])
      .then(([g, l]) => {
        setGainer(g?.[0] || null);
        setLoser(l?.[0] || null);
      })
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p className="error">{error}</p>;

  return (
    <div className="movers" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {gainer && (
        <div className="card green">
          <h3>Top Gainer 🚀</h3>
          <p>{gainer.name}</p>
          <p>${gainer.current_price}</p>
          <p>+{gainer.price_change_percentage_24h.toFixed(2)}%</p>
        </div>
      )}

      {loser && (
        <div className="card red">
          <h3>Top Loser 🔻</h3>
          <p>{loser.name}</p>
          <p>${loser.current_price}</p>
          <p>{loser.price_change_percentage_24h.toFixed(2)}%</p>
        </div>
      )}
    </div>
  );
}
