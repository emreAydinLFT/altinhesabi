import React from "react";

function SummaryCard({ data, currentPrice }) {
  const totalGrams = data.reduce((sum, entry) => sum + entry.grams, 0);
  const totalInvested = data.reduce(
    (sum, entry) => sum + entry.grams * entry.price,
    0
  );
  const currentValue = totalGrams * currentPrice;
  const profit = currentValue - totalInvested;

  return (
    <div className="card mt-4 shadow-sm border-success">
      <div className="card-body">
        <h5 className="card-title text-success">💡 Yatırım Özeti</h5>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">
            Toplam Gram: <strong>{totalGrams.toFixed(2)} gr</strong>
          </li>
          <li className="list-group-item">
            Toplam Yatırım: <strong>₺{totalInvested.toFixed(2)}</strong>
          </li>
          <li className="list-group-item">
            Güncel Değer: <strong>₺{currentValue.toFixed(2)}</strong>
          </li>
          <li
            className={`list-group-item ${
              profit >= 0 ? "text-success" : "text-danger"
            }`}
          >
            Kâr/Zarar: <strong>₺{profit.toFixed(2)}</strong>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default SummaryCard;
