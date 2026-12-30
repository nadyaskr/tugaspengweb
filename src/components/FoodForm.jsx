import { useState } from "react";

export default function FoodForm({ onAddFood }) {
  const [nama, setNama] = useState("");
  const [tersedia, setTersedia] = useState("true");

  function handleSubmit(e) {
    e.preventDefault();
    const cleanNama = nama.trim();
    if (!cleanNama) return;

    onAddFood({
      id: Date.now(),
      nama: cleanNama,
      tersedia: tersedia === "true",
    });

    setNama("");
    setTersedia("true");
  }

  return (
    <form className="food-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Tambah nama makanan baru..."
        value={nama}
        onChange={(e) => setNama(e.target.value)}
      />
      <select value={tersedia} onChange={(e) => setTersedia(e.target.value)}>
        <option value="true">Tersedia</option>
        <option value="false">Tidak tersedia</option>
      </select>
      <button type="submit">Tambah</button>
    </form>
  );
}