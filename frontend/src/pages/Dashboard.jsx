import CryptoChart from "../components/CryptoChart";
import TopMovers from "../components/TopMovers";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <CryptoChart />
      <TopMovers />
    </div>
  );
}
