import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

function InvestmentForm({ onAdd }) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [grams, setGrams] = useState(5);
  const [price, setPrice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const month = selectedDate.toISOString().slice(0, 7); // YYYY-MM format
    onAdd({ month, grams: parseFloat(grams), price: parseFloat(price) });
    setPrice('');
  };

  return (
    <form onSubmit={handleSubmit} className="p-3 border rounded bg-light">
      <div className="mb-2">
        <label>Ay Seçimi:</label>
        <DatePicker
          selected={selectedDate}
          onChange={(date) => setSelectedDate(date)}
          dateFormat="MM/yyyy"
          showMonthYearPicker
          className="form-control"
        />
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
