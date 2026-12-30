import { useState } from "react";

export default function FoodForm({ onAddFood }) {
  const [nama, setNama] = useState("");
  const [harga, setHarga] = useState("");
  const [tersedia, setTersedia] = useState("true");

  function handleHargaChange(e) {
    setHarga(e.target.value.replace(/\D/g, ""));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const cleanNama = nama.trim();
    const parsedHarga = parseInt(harga, 10);
    if (!cleanNama || !harga || Number.isNaN(parsedHarga) || parsedHarga <= 0) return;

    onAddFood({
      id: Date.now(),
      nama: cleanNama,
      harga: parsedHarga,
      tersedia: tersedia === "true",
    });

    setNama("");
    setHarga("");
    setTersedia("true");
  }

  return (
    <form className="food-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nama makanan..."
        value={nama}
        onChange={(e) => setNama(e.target.value)}
      />
      <input
        type="text"
        inputMode="numeric"
        placeholder="Harga (contoh: 15000)"
        value={harga}
        onChange={handleHargaChange}
      />
      <select value={tersedia} onChange={(e) => setTersedia(e.target.value)}>
        <option value="true">Tersedia</option>
        <option value="false">Tidak tersedia</option>
      </select>
      <button type="submit">Tambah</button>
    </form>
  );
}