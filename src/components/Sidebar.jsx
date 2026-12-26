import {
  House,
  Calculator,
  ChartNoAxesCombined,
  Clock,
  Settings
} from "lucide-react";

const items = [
  { id: "home", label: "Bosh sahifa", Icon: House },
  { id: "converter", label: "Konvertor", Icon: Calculator },
  { id: "chart", label: "Grafik", Icon: ChartNoAxesCombined },
  { id: "history", label: "Tarix", Icon: Clock },
  { id: "settings", label: "Sozlamalar", Icon: Settings },
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-logo">MY</div>
        <h2>MY DOLLAR</h2>
        <span>SMART CURRENCY</span>
      </div>

      <nav>
        {items.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`nav-item ${activePage === id ? "active" : ""}`}
            onClick={() => onNavigate(id)}
          >
            <Icon size={22} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        ♛ MY DOLLAR
      </div>
    </aside>
  );
}
