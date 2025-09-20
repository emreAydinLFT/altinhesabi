function InvestmentForm({ onAdd, onUpdate, editData }) {
  const [day, setDay] = useState(
    editData ? parseInt(editData.date.split("-")[2]) : new Date().getDate()
  );
  const [month, setMonth] = useState(
    editData ? parseInt(editData.date.split("-")[1]) - 1 : new Date().getMonth()
  );
  const [year, setYear] = useState(
    editData ? parseInt(editData.date.split("-")[0]) : new Date().getFullYear()
  );
  const [grams, setGrams] = useState(editData ? editData.grams : 5);
  const [price, setPrice] = useState(editData ? editData.price : "");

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

  // ... dropdownlar aynı kalıyor

  return (
    <form onSubmit={handleSubmit} className="p-3 border rounded bg-light">
      {/* tarih + gram + fiyat alanları */}
      <button className="btn btn-primary">
        {editData ? "Güncelle" : "Ekle"}
      </button>
    </form>
  );
}
