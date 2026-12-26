import { RefreshCw, Wifi } from "lucide-react";

export default function UpdateStatus({ loading, lastUpdate, error }) {
  return (
    <div className="panel update-status">
      <div className="status-icon">
        {loading ? <RefreshCw className="spin" /> : <Wifi />}
      </div>

      <div>
        <h3>{loading ? "Yangilanmoqda..." : "Kurs holati"}</h3>
        <p>{error || "Markaziy bank bilan aloqa"}</p>
        <small>
          Oxirgi tekshiruv: {lastUpdate || "Hali yo‘q"}
        </small>
      </div>

      <span className={error ? "offline" : "online"}>
        {error ? "OFFLINE" : "ONLINE"}
      </span>
    </div>
  );
}
