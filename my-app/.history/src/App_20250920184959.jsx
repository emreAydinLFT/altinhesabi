import React, { useState, useEffect } from "react";
import InvestmentForm from "./components/InvestmentForm";
import InvestmentTable from "./components/InvestmentTable";
import SummaryCard from "./components/SummaryCard";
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
      <h2 className="mb-4">📈 Altın Yatırım Takibi</h2>
      <p>
        Güncel Gram Altın Fiyatı: <strong>₺{currentPrice}</strong>
      </p>

      <div className="mb-4">
        <button
          className={`btn me-2 ${
            activeTab === "form" ? "btn-primary" : "btn-outline-primary"
          }`}
          onClick={() => setActiveTab("form")}
        >
          Yatırım Ekle
        </button>
        <button
          className={`btn ${
            activeTab === "table" ? "btn-primary" : "btn-outline-primary"
          }`}
          onClick={() => setActiveTab("table")}
        >
          Yatırımlarım
        </button>
      </div>

      {showSavedMessage && (
        <div className="alert alert-success">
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
    </div>
  );
}

export default App;
