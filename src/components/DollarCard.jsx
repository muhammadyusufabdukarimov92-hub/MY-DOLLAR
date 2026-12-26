import { TrendingUp, TrendingDown, DollarSign } from "lucide-react";

export default function DollarCard({ rate, diff, date }) {
  const change = Number(diff);
  const isUp = change >= 0;

  return (
    <div className="dollar-card">
      <div className="dollar-info">
        <span>USD / UZS</span>
        <h1>AQSH dollari</h1>
        <p>O‘zbekiston so‘miga nisbatan</p>
      </div>

      <div className="coin-3d">
        <DollarSign size={100} />
      </div>

      <div className="rate">
        {rate
          ? Number(rate).toLocaleString("uz-UZ")
          : "Yuklanmoqda..."}
        <small>UZS</small>
      </div>

      <div className={isUp ? "change up" : "change down"}>
        {isUp ? <TrendingUp /> : <TrendingDown />}
        {Number.isFinite(change) ? change.toFixed(2) : "—"} UZS
      </div>

      <p className="date">Kurs sanasi: {date || "—"}</p>
    </div>
  );
}
