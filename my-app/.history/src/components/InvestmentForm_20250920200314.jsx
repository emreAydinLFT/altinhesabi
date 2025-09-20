import React, { useState, useEffect } from "react";

function InvestmentForm({ onAdd, onUpdate, editData, currentPrice }) {
  const today = new Date().toISOString().split("T")[0];

  const [entry, setEntry] = useState({
    date: today,
    grams: "",
    price: currentPrice || "",
  });

  useEffect(() => {
    if (editData) {
      setEntry(editData);
    } else {
      setEntry((prev) => ({
        ...prev,
        price: currentPrice || "",
      }));
    }
  }, [editData, currentPrice]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEntry({ ...entry, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!entry.date || !entry.grams || !entry.price) return;
    const formattedEntry = {
      date: entry.date,
      grams: parseFloat(entry.grams),
      price: parseFloat(entry.price),
    };
    if (editData) {
      onUpdate(formattedEntry);
    } else {
      onAdd(formattedEntry);
    }
    setEntry({ date: today, grams: "", price: currentPrice || "" });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="mb-3">
        <label className="form-label">Tarih</label>
        <input
          type="date"
          name="date"
          className="form-control"
          value={entry.date}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Gram</label>
        <input
          type="number"
          name="grams"
          className="form-control"
          value={entry.grams}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Alış Fiyatı (₺)</label>
        <input
          type="number"
          name="price"
          className="form-control"
          value={entry.price}
          onChange={handleChange}
          required
        />
      </div>
      <button type="submit" className="btn btn-primary">
        {editData ? "Güncelle" : "Kaydet"}
      </button>
    </form>
  );
}

export default InvestmentForm;
