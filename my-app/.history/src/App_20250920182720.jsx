import React, { useState } from "react";

function InvestmentForm({ onAdd }) {
  const today = new Date();
  const defaultMonth = today.getMonth(); // 0-11
  const defaultYear = today.getFullYear();

  const [month, setMonth] = useState(defaultMonth);
  const [year, setYear] = useState(defaultYear);
  const [grams, setGrams] = useState(5);
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const formattedMonth = `${year}-${String(month + 1).padStart(2, "0")}`; // YYYY-MM
    onAdd({
      month: formattedMonth,
      grams: parseFloat(grams),
      price: parseFloat(price),
    });
    setPrice("");
  };

  const months = [
    "Ocak",
    "Şubat",
    "Mart",
    "Nisan",
    "Mayıs",
    "Haziran",
    "Temmuz",
    "Ağustos",
    "Eylül",
    "Ekim",
    "Kasım",
    "Aralık",
  ];

  const years = [];
  for (let y = defaultYear - 5; y <= defaultYear + 5; y++) {
    years.push(y);
  }

  return (
    <form onSubmit={handleSubmit} className="p-3 border rounded bg-light">
      <div className="mb-2">
        <label>Ay:</label>
        <select
          className="form-select"
          value={month}
          onChange={(e) => setMonth(parseInt(e.target.value))}
        >
          {months.map((m, i) => (
            <option key={i} value={i}>
              {m}
            </option>
          ))}
        </select>
      </div>
      <div className="mb-2">
        <label>Yıl:</label>
        <select
          className="form-select"
          value={year}
          onChange={(e) => setYear(parseInt(e.target.value))}
        >
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>
      <div className="mb-2">
        <label>Gram:</label>
        <input
          type="number"
          className="form-control"
          value={grams}
          onChange={(e) => setGrams(e.target.value)}
        />
      </div>
      <div className="mb-2">
        <label>Gram Fiyatı (₺):</label>
        <input
          type="number"
          className="form-control"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
      </div>
      <button className="btn btn-primary">Ekle</button>
    </form>
  );
}

export default InvestmentForm;
