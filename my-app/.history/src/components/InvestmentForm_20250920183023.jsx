import React, { useState } from "react";

function InvestmentForm({ onAdd }) {
  const today = new Date();
  const defaultDay = today.getDate();
  const defaultMonth = today.getMonth(); // 0-11
  const defaultYear = today.getFullYear();

  const [day, setDay] = useState(defaultDay);
  const [month, setMonth] = useState(defaultMonth);
  const [year, setYear] = useState(defaultYear);
  const [grams, setGrams] = useState(5);
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const formattedDate = `${year}-${String(month + 1).padStart(
      2,
      "0"
    )}-${String(day).padStart(2, "0")}`;
    onAdd({
      date: formattedDate,
      grams: parseFloat(grams),
      price: parseFloat(price),
    });
    setPrice("");
  };

  const months = [
    "01",
    "02",
    "03",
    "04",
    "05",
    "06",
    "07",
    "08",
    "09",
    "10",
    "11",
    "12",
  ];
  const years = Array.from({ length: 11 }, (_, i) => defaultYear - 5 + i);
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <form onSubmit={handleSubmit} className="p-3 border rounded bg-light">
      <div className="mb-2 d-flex gap-2 align-items-center">
        <label className="form-label me-2">Tarih:</label>
        <select
          className="form-select form-select-sm w-auto"
          value={day}
          onChange={(e) => setDay(parseInt(e.target.value))}
        >
          {days.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
        <select
          className="form-select form-select-sm w-auto"
          value={month}
          onChange={(e) => setMonth(parseInt(e.target.value))}
        >
          {months.map((m, i) => (
            <option key={i} value={i}>
              {m}
            </option>
          ))}
        </select>
        <select
          className="form-select form-select-sm w-auto"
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
