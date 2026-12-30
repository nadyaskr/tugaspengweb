export default function FoodCard({ food }) {
  return (
    <article className="food-card">
      <h3>{food.nama}</h3>
      <span className={`food-status ${food.tersedia ? "is-ok" : "is-out"}`}>
        {food.tersedia ? "Tersedia" : "Tidak tersedia"}
      </span>
    </article>
  );
}