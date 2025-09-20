import React, { useState, useEffect } from "react";
import InvestmentForm from "./components/InvestmentForm";
import InvestmentTable from "./components/InvestmentTable";
import SummaryCard from "./components/SummaryCard";
import InvestmentChart from "./components/InvestmentChart.jsx";
import axios from "axios";

function App() {
  const [investments, setInvestments] = useState([]);
  const [currentPrice, setCurrentPrice] = useState(0);
  const [editIndex, setEditIndex] = useState(null);
  const [activeTab, setActiveTab] = useState("form");
  const [showSavedMessage, setShowSavedMessage] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("investments");
    if (saved) {
      setInvestments(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("investments", JSON.stringify(investments));
  }, [investments]);

  useEffect(() => {
    const fetchGoldPrice = async () => {
      try {
        const response = await axios.get("https://www.goldapi.io/api/XAU/TRY", {
          headers: {
            "x-access-token": "YOUR_API_KEY",
            "Content-Type": "application/json",
          },
        });
        const pricePerGram = response.data.price_gram_24k;
        setCurrentPrice(parseFloat(pricePerGram).toFixed(2));
      } catch (error) {
        console.error("Altın fiyatı alınamadı:", error);
        setCurrentPrice(4985);
      }
    };

    fetchGoldPrice();
  }, []);

  const handleAddInvestment = (entry) => {
    if (!entry.price || !entry.grams || !entry.date) return;
    setInvestments([...investments, entry]);
    setShowSavedMessage(true);
    setTimeout(() => setShowSavedMessage(false), 2000);
    setActiveTab("table");
  };

  const handleDelete = (index) => {
    const updated = [...investments];
    updated.splice(index, 1);
    setInvestments(updated);
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setActiveTab("form");
  };

  const handleUpdate = (updatedEntry) => {
    const updated = [...investments];
    updated[editIndex] = updatedEntry;
    setInvestments(updated);
    setEditIndex(null);
    setActiveTab("table");
  };

  const handleClear = () => {
    setInvestments([]);
    localStorage.removeItem("investments");
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-sm p-4">
        <h2 className="mb-4 text-center text-primary">
          📈 Altın Yatırım Takibi
        </h2>
        <p className="text-center">
          Güncel Gram Altın Fiyatı:{" "}
          <strong className="text-success">₺{currentPrice}</strong>
        </p>

        <div className="d-flex justify-content-center mb-4 gap-3">
          <button
            className={`btn ${
              activeTab === "form" ? "btn-outline-success" : "btn-light"
            }`}
            onClick={() => setActiveTab("form")}
          >
            ➕ Yatırım Ekle
          </button>
          <button
            className={`btn ${
              activeTab === "table" ? "btn-outline-info" : "btn-light"
            }`}
            onClick={() => setActiveTab("table")}
          >
            📋 Yatırımlarım
          </button>
          <button
            className={`btn ${
              activeTab === "chart" ? "btn-outline-warning" : "btn-light"
            }`}
            onClick={() => setActiveTab("chart")}
          >
            📊 Grafik
          </button>
        </div>

        {showSavedMessage && (
          <div className="alert alert-success text-center">
            ✅ Yatırım başarıyla kaydedildi!
          </div>
        )}

        {activeTab === "form" && (
          <InvestmentForm
            onAdd={handleAddInvestment}
            onUpdate={handleUpdate}
            editData={editIndex !== null ? investments[editIndex] : null}
          />
        )}

        {activeTab === "table" && investments.length > 0 && (
          <>
            <InvestmentTable
              data={investments}
              currentPrice={currentPrice}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
            <SummaryCard data={investments} currentPrice={currentPrice} />
            <button className="btn btn-danger mt-3" onClick={handleClear}>
              Tüm Verileri Temizle
            </button>
          </>
        )}

        {activeTab === "chart" && (
          <InvestmentChart data={investments} currentPrice={currentPrice} />
        )}
      </div>
    </div>
  );
}

export default App;
