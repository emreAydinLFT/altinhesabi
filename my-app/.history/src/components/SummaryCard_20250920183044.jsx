function SummaryCard({ data, currentPrice }) {
  const totalGrams = data.reduce((sum, d) => sum + d.grams, 0);
  const totalInvested = data.reduce((sum, d) => sum + d.grams * d.price, 0);
  const currentValue = totalGrams * currentPrice;
  const profit = currentValue - totalInvested;

  return (
    <div className="card mt-4">
      <div className="card-body">
        <h5 className="card-title">Yatırım Özeti</h5>
        <p>Toplam Gram: {totalGrams.toFixed(2)} gr</p>
        <p>Toplam Yatırım: ₺{totalInvested.toFixed(2)}</p>
        <p>Güncel Değer: ₺{currentValue.toFixed(2)}</p>
        <p className={profit >= 0 ? "text-success" : "text-danger"}>
          Kâr/Zarar: ₺{profit.toFixed(2)}
        </p>
      </div>
    </div>
  );
}

export default SummaryCard;
