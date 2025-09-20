import React, { useState, useEffect } from 'react';
import InvestmentForm from './components/InvestmentForm';
import InvestmentTable from './components/InvestmentTable';
import SummaryCard from './components/SummaryCard';
import axios from 'axios';

function App() {
  const [investments, setInvestments] = useState([]);
  const [currentPrice, setCurrentPrice] = useState(0);

  // Verileri localStorage'dan yükle
  useEffect(() => {
    const saved = localStorage.getItem('investments');
    if (saved) {
      setInvestments(JSON.parse(saved));
    }
  }, []);

  // Verileri localStorage'a kaydet
  useEffect(() => {
    localStorage.setItem('investments', JSON.stringify(investments));
  }, [investments]);

  // Altın fiyatını API'den çek
  useEffect(() => {
    const fetchGoldPrice = async () => {
      try {
        const response = await axios.get(
          'https://metals-api.com/api/latest',
          {
            params: {
              access_key: 'your_api_key_here', // 🔑 Buraya kendi API key'ini yaz
              base: 'TRY',
              symbols: 'XAU'
            }
          }
        );
        const pricePerOunce = response.data.rates.XAU;
        const pricePerGram = pricePerOunce / 31.1035; // 1 ons = 31.1035 gram
        setCurrentPrice(pricePerGram.toFixed(2));
      } catch (error) {
        console.error('Altın fiyatı alınamadı:', error);
      }
    };

    fetchGoldPrice();
  }, []);

  const handleAddInvestment = (entry) => {
    if (!entry.price || !entry.grams || !entry.month) return;
    setInvestments([...investments, entry]);
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">📈 Altın Yatırım Takibi</h2>
      <p>Güncel Gram Altın Fiyatı: <strong>₺{currentPrice}</strong></p>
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
