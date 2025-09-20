import React, { useState, useEffect } from "react";
import InvestmentForm from "./components/InvestmentForm";
import InvestmentTable from "./components/InvestmentTable";
import SummaryCard from "./components/SummaryCard";
import axios from "axios";

function App() {
  const [investments, setInvestments] = useState([]);
  const [currentPrice, setCurrentPrice] = useState(4985); // Başlangıç fiyatı

  useEffect(() => {
    // Gerçek bir API'den fiyat çekmek istersen:
    axios
      .get("https://apigw.vakifbank.com.tr:8443")
      .then((res) => setCurrentPrice(res.data.price));
  }, []);

  const handleAddInvestment = (entry) => {
    if (!entry.price || !entry.grams || !entry.month) return;
    setInvestments([...investments, entry]);
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">📈 Altın Yatırım Takibi</h2>
      <InvestmentForm onAdd={handleAddInvestment} />
      {investments.length > 0 && (
        <>
          <InvestmentTable data={investments} currentPrice={currentPrice} />
          <SummaryCard data={investments} currentPrice={currentPrice} />
        </>
      )}
    </div>
  );
}

export default App;
