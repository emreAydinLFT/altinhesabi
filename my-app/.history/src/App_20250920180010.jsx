import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [gram, setGram] = useState("");
  const [currentRate, setCurrentRate] = useState("");
  const [buyRate, setBuyRate] = useState("");
  const [profit, setProfit] = useState(null);
  const [activeTab, setActiveTab] = useState("gold");

  const handleCalculate = () => {
    const g = parseFloat(gram);
    const current = parseFloat(currentRate);
    const buy = parseFloat(buyRate);

    if (isNaN(g) || isNaN(current) || isNaN(buy)) return;

    const p = (current - buy) * g;
    setProfit(p.toFixed(2));
  };

  return (
    <div className="vh-100 d-flex flex-column">
      {/* Sekmeler */}
      <ul className="nav nav-tabs justify-content-around">
        <li className="nav-item">
          <button
            type="button"
            className={`nav-link ${activeTab === "gold" ? "active" : ""}`}
            onClick={() => setActiveTab("gold")}
          >
            Altın
          </button>
        </li>
        <li className="nav-item">
          <button
            type="button"
            className={`nav-link ${activeTab === "entry" ? "active" : ""}`}
            onClick={() => setActiveTab("entry")}
          >
            Giriş
          </button>
        </li>
        <li className="nav-item">
          <button
            type="button"
            className={`nav-link ${activeTab === "track" ? "active" : ""}`}
            onClick={() => setActiveTab("track")}
          >
            Takip
          </button>
        </li>
      </ul>

      {/* Altın Sekmesi */}
      {activeTab === "gold" && (
        <div className="flex-grow-1 d-flex flex-column justify-content-center align-items-center bg-light p-3">
          <div className="card p-3 shadow" style={{ maxWidth: 400, width: "100%" }}>
            <h4 className="text-center mb-3">Altın Kar/Zarar Hesaplama</h4>

            <div className="mb-2">
              <label className="form-label">Altın Gramı</label>
              <input
                type="number"
                className="form-control"
                value={gram}
                onChange={(e) => setGram(e.target.value)}
                placeholder="Gram girin"
              />
            </div>

            <div className="mb-2">
              <label className="form-label">Güncel Kur</label>
              <input
                type="number"
                className="form-control"
                value={currentRate}
                onChange={(e) => setCurrentRate(e.target.value)}
                placeholder="Güncel TL/Gram"
              />
            </div>

            <div className="mb-2">
              <label className="form-label">Alış Kuru</label>
              <input
                type="number"
                className="form-control"
                value={buyRate}
                onChange={(e) => setBuyRate(e.target.value)}
                placeholder="Alış TL/Gram"
              />
            </div>

            <button
              type="button"
              className="btn btn-primary w-100 mt-2"
              onClick={handleCalculate}
            >
              Hesapla
            </button>

            {profit !== null && (
              <div
                className={`alert mt-3 ${
                  profit >= 0 ? "alert-success" : "alert-danger"
                }`}
              >
                Kar/Zarar: {profit} TL
              </div>
            )}
          </div>
        </div>
      )}

      {/* Giriş Sekmesi */}
      {activeTab === "entry" && (
        <div className="flex-grow-1 d-flex justify-content-center align-items-center bg-light">
          <p className="text-muted">Giriş sekmesi şimdilik boş</p>
        </div>
      )}

      {/* Takip Sekmesi */}
      {activeTab === "track" && (
        <div className="flex-grow-1 d-flex justify-content-center align-items-center bg-light">
          <p className="text-muted">Takip sekmesi şimdilik boş</p>
        </div>
      )}
    </div>
  );
}

export default App;
