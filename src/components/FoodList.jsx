import FoodCard from "./FoodCard.jsx";

export default function FoodList({ foods, totalAllFoods, query }) {
  if (totalAllFoods === 0) {
    return <p className="empty-state">Belum ada data Makanan</p>;
  }

  if (foods.length === 0) {
    return <p className="empty-state">Makanan &quot;{query}&quot; tidak tersedia</p>;
  }

  return (
    <div className="food-grid">
      {foods.map((food) => (
        <FoodCard key={food.id} food={food} />
      ))}
    </div>
  );
}