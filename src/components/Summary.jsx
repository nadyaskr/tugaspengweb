export default function Summary({ total, tersedia, query }) {
  return (
    <section className="summary-bar">
      <p>
        {query
          ? `Hasil "${query}": ${total} menu (${tersedia} tersedia)`
          : `Total makanan: ${total} | Tersedia: ${tersedia}`}
      </p>
    </section>
  );
}