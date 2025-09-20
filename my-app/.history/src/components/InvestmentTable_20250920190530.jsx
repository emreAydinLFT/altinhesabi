import React from "react";

function InvestmentTable({ data, currentPrice, onDelete, onEdit }) {
  return (
    <div className="table-responsive">
      <table className="table table-bordered table-striped mt-4">
        <thead className="table-primary text-center">
          <tr>
            <th>Tarih</th>
            <th>Gram</th>
            <th>Alış Fiyatı (₺)</th>
            <th>Toplam Tutar (₺)</th>
            <th>Güncel Değer (₺)</th>
            <th>Kâr/Zarar (₺)</th>
            <th>İşlem</th>
          </tr>
        </thead>
        <tbody>
          {data.map((entry, index) => {
            const total = entry.grams * entry.price;
            const currentValue = entry.grams * currentPrice;
            const profit = currentValue - total;

            return (
              <tr key={index} className="text-center align-middle">
                <td>{entry.date}</td>
                <td>{entry.grams}</td>
                <td>{entry.price.toFixed(2)}</td>
                <td>{total.toFixed(2)}</td>
                <td>{currentValue.toFixed(2)}</td>
                <td
                  className={
                    profit >= 0 ? "text-success fw-bold" : "text-danger fw-bold"
                  }
                >
                  {profit >= 0 ? "▲" : "▼"} ₺{profit.toFixed(2)}
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-warning me-2"
                    onClick={() => onEdit(index)}
                  >
                    Düzenle
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => onDelete(index)}
                  >
                    Sil
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default InvestmentTable;
