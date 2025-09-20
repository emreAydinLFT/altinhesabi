import React, { useState, useEffect } from "react";
import InvestmentForm from "./components/InvestmentForm";
import InvestmentTable from "./components/InvestmentTable";
import SummaryCard from "./components/SummaryCard";
import axios from "axios";

function App() {
  const [investments, setInvestments] = useState([]);
  const [currentPrice, setCurrentPrice] = useState(0);

  // Verileri localStorage'dan yükle
  useEffect(() => {
    const saved = localStorage.getItem("investments");
    if (saved) {
      setInvestments(JSON.parse(saved));
    }
  }, []);

  // Verileri localStorage'a kaydet
  useEffect(() => {
    localStorage.setItem("investments", JSON.stringify(investments));
  }, [investments]);

  // Altın fiyatını API'den çek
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

  const handleAddInvestment = (entry) => {
    if (!entry.price || !entry.grams || !entry.month) return;
    setInvestments([...investments, entry]);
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
      <InvestmentForm onAdd={handleAddInvestment} />
      {investments.length > 0 && (
        <>
          <InvestmentTable data={investments} currentPrice={currentPrice} />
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
