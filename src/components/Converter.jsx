import { useState } from "react";

export default function Converter({ rate }) {
  const [usd, setUsd] = useState("1");

  const sum = Number(usd) * Number(rate);

  return (
    <div className="panel converter">
      <h2>💱 Valyuta konvertori </h2>

      <label>Dollar (USD)</label>
      <input
        type="number"
        min="0"
        value={usd}
        onChange={(e) => setUsd(e.target.value)}
      />

      <div className="conversion-result">
        {rate && Number.isFinite(sum)
          ? sum.toLocaleString("uz-UZ", {
              maximumFractionDigits: 2,
            }) + " UZS"
          : "Kurs kutilmoqda..."}
      </div>
    </div>
  );
}
