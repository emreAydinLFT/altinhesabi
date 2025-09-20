import React, { useState } from 'react';

function InvestmentForm({ onAdd }) {
  const [month, setMonth] = useState('');
  const [grams, setGrams] = useState(5);
  const [price, setPrice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ month, grams: parseFloat(grams), price: parseFloat(price) });
    setMonth('');
    setPrice('');
  };

  return (
    <form onSubmit={handleSubmit} className="p-3 border rounded bg-light">
      <div className="mb-2">
        <label>Ay:</label>
        <input type="month" className="form-control" value={month} onChange={(e) => setMonth(e.target.value)} required />
      </div>
      <div className="mb-2">
        <label>Gram:</label>
        <input type="number" className="form-control" value={grams} onChange={(e) => setGrams(e.target.value)} />
      </div>
      <div className="mb-2">
        <label>Gram Fiyatı (₺):</label>
        <input type="number" className="form-control" value={price} onChange={(e) => setPrice(e.target.value)} required />
      </div>
      <button className="btn btn-primary">Ekle</button>
    </form>
  );
}

export default InvestmentForm;
