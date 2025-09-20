import React, { useState, useEffect } from "react";

function InvestmentForm({ onAdd, onUpdate, editData }) {
  const today = new Date();
  const [day, setDay] = useState(today.getDate());
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [grams, setGrams] = useState(5);
  const [price, setPrice] = useState("");

  useEffect(() => {
    if (editData) {
      const [y, m, d] = editData.date.split("-");
      setYear(parseInt(y));
      setMonth(parseInt(m) - 1);
      setDay(parseInt(d));
      setGrams(editData.grams);
      setPrice(editData.price);
    }
  }, [editData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formattedDate = `${year}-${String(month + 1).padStart(
      2,
      "0"
    )}-${String(day).padStart(2, "0")}`;
    const entry = {
      date: formattedDate,
      grams: parseFloat(grams),
      price: parseFloat(price),
    };
    editData ? onUpdate(entry) : onAdd(entry);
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
  const years = Array.from(
    { length: 11 },
    (_, i) => today.getFullYear() - 5 + i
  );
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <form onSubmit={handleSubmit} className="p-3 border rounded bg-light">
      <div className="mb-3">
        <label className="form-label">Tarih</label>
        <div className="d-flex gap-2 flex-wrap">
          <select
            className="form-select w-auto"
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
            className="form-select w-auto"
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
            className="form-select w-auto"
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
      </div>

      <div className="mb-3">
        <label className="form-label">Gram</label>
        <input
          type="number"
          className="form-control"
          value={grams}
          onChange={(e) => setGrams(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Gram Fiyatı (₺)</label>
        <input
          type="number"
          className="form-control"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
      </div>
      <button className="btn btn-primary">
        {editData ? "Güncelle" : "Ekle"}
      </button>
    </form>
  );
}

export default InvestmentForm;
