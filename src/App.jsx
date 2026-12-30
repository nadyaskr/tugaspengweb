import { useState } from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import FoodSearch from "./components/FoodSearch.jsx";
import Summary from "./components/Summary.jsx";
import FoodForm from "./components/FoodForm.jsx";
import FoodList from "./components/FoodList.jsx";

const INITIAL_FOODS = [
  { id: 1, nama: "Nasi Ayam Bakar", harga: 18000, tersedia: true },
  { id: 2, nama: "Tempe Orek", harga: 7000, tersedia: true },
  { id: 3, nama: "Es Teh Manis", harga: 5000, tersedia: false },
  { id: 4, nama: "Ayam Geprek", harga: 15000, tersedia: true },
  { id: 5, nama: "Bakso Urat", harga: 16000, tersedia: false },
];

export default function App() {
  const [foods, setFoods] = useState(INITIAL_FOODS);
  const [query, setQuery] = useState("");

  function handleAddFood(newFood) {
    setFoods((prev) => [...prev, newFood]);
  }

  const cleanQuery = query.trim().toLowerCase();
  const filteredFoods = foods.filter((food) =>
    food.nama.toLowerCase().includes(cleanQuery)
  );
  const tersediaCount = filteredFoods.filter((food) => food.tersedia).length;

  return (
    <div className="app-container">
      <Header
        title="Cek Ketersediaan Makanan"
        subtitle="Cari nama makanan untuk cek tersedia atau tidak"
      />
      <FoodSearch query={query} onQueryChange={setQuery} />
      <Summary
        total={filteredFoods.length}
        tersedia={tersediaCount}
        query={query.trim()}
      />
      <FoodForm onAddFood={handleAddFood} />
      <FoodList
        foods={filteredFoods}
        totalAllFoods={foods.length}
        query={query.trim()}
      />
    </div>
  );
}