import { useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import DollarCard from "./components/DollarCard";
import Converter from "./components/Converter";
import Chart from "./components/Chart";
import UpdateStatus from "./components/UpdateStatus";
import "./App.css";

const API = "https://cbu.uz/uz/arkhiv-kursov-valyut/json/USD/";

export default function App() {
  const [currency, setCurrency] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdate, setLastUpdate] = useState("");
  const [history, setHistory] = useState([]);
  const [activePage, setActivePage] = useState("home");

  // Tashqi ko‘rinish rejimi
  const [theme, setTheme] = useState(
    () => localStorage.getItem("myDollarTheme") || "obsidian"
  );

  useEffect(() => {
    localStorage.setItem("myDollarTheme", theme);
  }, [theme]);

  // Dollar Alert sozlamalari
  const [alertTarget, setAlertTarget] = useState(
    () => localStorage.getItem("myDollarTarget") || "12500"
  );

  const [alertDirection, setAlertDirection] = useState(
    () => localStorage.getItem("myDollarDirection") || "up"
  );

  const [alertEnabled, setAlertEnabled] = useState(
    () => localStorage.getItem("myDollarEnabled") === "true"
  );

  const [permission, setPermission] = useState(
    () => "Notification" in window
      ? Notification.permission
      : "unsupported"
  );

  const previousRate = useRef(null);

  useEffect(() => {
    localStorage.setItem("myDollarTarget", alertTarget);
    localStorage.setItem("myDollarDirection", alertDirection);
    localStorage.setItem("myDollarEnabled", String(alertEnabled));
  }, [alertTarget, alertDirection, alertEnabled]);

  // Bildirishnomalarga ruxsat
  async function enableNotifications() {
    if (!("Notification" in window)) {
      alert("Brauzeringiz bildirishnomalarni qo‘llab-quvvatlamaydi.");
      return;
    }

    const result = await Notification.requestPermission();
    setPermission(result);
  }

  // Dollar kursini olish
  useEffect(() => {
    let active = true;

    async function getRate() {
      setLoading(true);

      try {
        const response = await fetch(API);

        if (!response.ok) {
          throw new Error("Server bilan aloqa yo‘q");
        }

        const data = await response.json();
        const usd = data.find((item) => item.Ccy === "USD");

        if (!usd || !Number.isFinite(Number(usd.Rate))) {
          throw new Error("Kurs topilmadi");
        }

        if (!active) return;

        const currentRate = Number(usd.Rate);
        const oldRate = previousRate.current;
        const target = Number(alertTarget);

        if (
          oldRate !== null &&
          alertEnabled &&
          Number.isFinite(target) &&
          target > 0 &&
          permission === "granted"
        ) {
          const reached =
            alertDirection === "up"
              ? oldRate < target && currentRate >= target
              : oldRate > target && currentRate <= target;

          if (reached) {
            new Notification("MY DOLLAR 💎", {
              body: `Dollar kursi ${currentRate.toLocaleString("uz-UZ")} so‘mga yetdi!`,
              icon: "/favicon.ico",
            });
          }
        }

        previousRate.current = currentRate;
        setCurrency(usd);

        setHistory((old) => {
          const updated = [...old, currentRate];
          return updated.slice(-20);
        });

        setLastUpdate(new Date().toLocaleTimeString("uz-UZ"));
        setError("");
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    getRate();

    const timer = setInterval(getRate, 60000);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [alertTarget, alertDirection, alertEnabled, permission]);

  const pageTitles = {
    home: "Bosh sahifa",
    converter: "Valyuta konvertori",
    chart: "Kurs grafigi",
    history: "Kurs tarixi",
    settings: "Sozlamalar",
  };

  function renderPage() {
    switch (activePage) {
      case "converter":
        return <Converter rate={currency?.Rate} />;

      case "chart":
        return <Chart history={history} />;

      case "history":
        return (
          <section className="panel page-panel">
            <h2>Kurs tarixi</h2>
            <p>
              Ilova ishga tushganidan beri kuzatilgan kurslar:
            </p>

            {history.length ? (
              <div className="history-list">
                {[...history].reverse().map((rate, index) => (
                  <div
                    className="history-row"
                    key={`${index}-${rate}`}
                  >
                    <span>{history.length - index}.</span>
                    <strong>
                      {rate.toLocaleString("uz-UZ")} UZS
                    </strong>
                  </div>
                ))}
              </div>
            ) : (
              <p>Hozircha ma'lumot yo‘q.</p>
            )}
          </section>
        );

      case "settings":
        return (
          <section className="panel page-panel">
            <h2>Sozlamalar</h2>

            {/* Tashqi ko‘rinish */}
            <h3>🎨 Tashqi ko‘rinish</h3>

            <label>
              Ko‘rinish rejimi
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
              >
                <option value="obsidian">Obsidian — Asl dizayn</option>
                <option value="comfort">Eye Comfort — Ko‘zga mos</option>
                <option value="light">Light — Yorug‘ rejim</option>
              </select>
            </label>

            <hr />

            <div className="settings-row">
              <span>Ilova nomi</span>
              <strong>MY DOLLAR</strong>
            </div>

            <div className="settings-row">
              <span>Valyuta</span>
              <strong>USD / UZS</strong>
            </div>

            <div className="settings-row">
              <span>Yangilanish oralig‘i</span>
              <strong>60 soniya</strong>
            </div>

            <div className="settings-row">
              <span>Ma'lumot manbasi</span>
              <strong>Markaziy bank</strong>
            </div>

            <hr />

            <h2>🔔 Dollar Alert</h2>
            <p>
              Dollar kursi belgilangan qiymatga yetganda xabar ol.
            </p>

            <label>
              Ogohlantirish chegarasi (UZS)
              <input
                type="number"
                min="1"
                value={alertTarget}
                onChange={(e) => setAlertTarget(e.target.value)}
                placeholder="Masalan: 12500"
              />
            </label>

            <label>
              Kurs yo‘nalishi
              <select
                value={alertDirection}
                onChange={(e) => setAlertDirection(e.target.value)}
              >
                <option value="up">Ko‘tarilganda</option>
                <option value="down">Pasayganda</option>
              </select>
            </label>

            <label>
              <input
                type="checkbox"
                checked={alertEnabled}
                onChange={(e) => setAlertEnabled(e.target.checked)}
              />
              Dollar Alert faol
            </label>

            <button onClick={enableNotifications}>
              🔔 Bildirishnomalarga ruxsat berish
            </button>

            <p>
              Bildirishnoma holati:{" "}
              {permission === "granted"
                ? "Ruxsat berilgan ✅"
                : permission === "denied"
                  ? "Bloklangan ❌"
                  : permission === "unsupported"
                    ? "Qo‘llab-quvvatlanmaydi"
                    : "Ruxsat kutilmoqda"}
            </p>
          </section>
        );

      default:
        return (
          <>
            <DollarCard
              rate={currency?.Rate}
              diff={currency?.Diff}
              date={currency?.Date}
            />

            <div className="dashboard-grid">
              <Converter rate={currency?.Rate} />

              <UpdateStatus
                loading={loading}
                lastUpdate={lastUpdate}
                error={error}
              />
            </div>

            <Chart history={history} />
          </>
        );
    }
  }

  return (
    <div className="app" data-theme={theme}>
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="eyebrow">
              PREMIUM CURRENCY APP
            </span>
            <h1>{pageTitles[activePage]}</h1>
          </div>

          <div className="top-status">
            ● {error ? "OFFLINE" : "ONLINE"}
          </div>
        </header>

        {renderPage()}

        <footer>
          MY DOLLAR <span>♛</span> O‘z vaqtida, aniq ma’lumot!
          <p>Rasmiy manba: O‘zbekiston Markaziy banki</p>
        </footer>
      </main>
    </div>
  );
}