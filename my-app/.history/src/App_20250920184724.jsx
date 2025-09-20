import React, { useState, useEffect } from "react";
import InvestmentForm from "./components/InvestmentForm";
import InvestmentTable from "./components/InvestmentTable";
import SummaryCard from "./components/SummaryCard";
import axios from "axios";

function App() {
  const [investments, setInvestments] = useState([]);
  const [currentPrice, setCurrentPrice] = useState(0);
  const [editIndex, setEditIndex] = useState(null);

  // localStorage'tan verileri yükle
  useEffect(() => {
    const saved = localStorage.getItem("investments");
    if (saved) {
      setInvestments(JSON.parse(saved));
    }
  }, []);

  // localStorage'a verileri kaydet
  useEffect(() => {
    localStorage.setItem("investments", JSON.stringify(investments));
  }, [investments]);

  // Güncel altın fiyatını çek
  useEffect(() => {
    const fetchGoldPrice = async () => {
      try {
        const response = await axios.get("https://www.goldapi.io/api/XAU/TRY", {
          headers: {
            "x-access-token": "YOUR_API_KEY", // 🔑 Buraya kendi API anahtarını yaz
            "Content-Type": "application/json",
          },
        });
        const pricePerGram = response.data.price_gram_24k;
        setCurrentPrice(parseFloat(pricePerGram).toFixed(2));
      } catch (error) {
        console.error("Altın fiyatı alınamadı:", error);
        setCurrentPrice(4985); // Yedek fiyat
      }
    };

    fetchGoldPrice();
  }, []);

  // Yeni yatırım ekle
  const handleAddInvestment = (entry) => {
    if (!entry.price || !entry.grams || !entry.date) return;
    setInvestments([...investments, entry]);
  };

  // Yatırımı sil
  const handleDelete = (index) => {
    const updated = [...investments];
    updated.splice(index, 1);
    setInvestments(updated);
  };

  // Düzenleme moduna geç
  const handleEdit = (index) => {
    setEditIndex(index);
  };

  // Yatırımı güncelle
  const handleUpdate = (updatedEntry) => {
    const updated = [...investments];
    updated[editIndex] = updatedEntry;
    setInvestments(updated);
    setEditIndex(null);
  };

  // Tüm verileri temizle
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

      <InvestmentForm
        onAdd={handleAddInvestment}
        onUpdate={handleUpdate}
        editData={editIndex !== null ? investments[editIndex] : null}
      />

      {investments.length > 0 && (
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
