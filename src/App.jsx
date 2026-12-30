import { useState, useEffect, useMemo, useCallback } from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import FoodSearch from "./components/FoodSearch.jsx";
import Summary from "./components/Summary.jsx";
import FoodForm from "./components/FoodForm.jsx";
import FoodList from "./components/FoodList.jsx";
import { filterFoods, countFoodSummary } from "./utils/foodUtils.js";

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
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  const handleAddFood = useCallback((newFood) => {
    setFoods((prev) => [...prev, newFood]);
  }, []);

  const filteredFoods = useMemo(
    () => filterFoods(foods, debouncedQuery),
    [foods, debouncedQuery]
  );

  const summary = useMemo(
    () => countFoodSummary(filteredFoods),
    [filteredFoods]
  );

  return (
    <div className="app-container">
      <Header
        title="Cek Ketersediaan Makanan"
        subtitle="Cari nama makanan untuk cek tersedia atau tidak"
      />
      <FoodSearch query={query} onQueryChange={setQuery} />
      <Summary
        total={summary.total}
        tersedia={summary.tersedia}
        query={debouncedQuery.trim()}
      />
      <FoodForm onAddFood={handleAddFood} />
      <FoodList
        foods={filteredFoods}
        totalAllFoods={foods.length}
        query={debouncedQuery.trim()}
      />
    </div>
  );
}