export function validateFoodInput(nama, harga) {
  const cleanNama = typeof nama === "string" ? nama.trim() : "";
  if (!cleanNama) {
    return { valid: false, error: "Nama makanan wajib diisi." };
  }

  if (harga === undefined || harga === null || String(harga).trim() === "") {
    return { valid: false, error: "Harga wajib diisi." };
  }

  const parsedHarga = Number(harga);
  if (Number.isNaN(parsedHarga) || parsedHarga <= 0) {
    return { valid: false, error: "Harga harus lebih dari 0." };
  }

  return { valid: true, nama: cleanNama, harga: parsedHarga, error: "" };
}

export function filterFoods(foods, query) {
  if (!Array.isArray(foods)) return [];
  const cleanQuery = typeof query === "string" ? query.trim().toLowerCase() : "";
  if (!cleanQuery) return foods;

  return foods.filter(
    (food) =>
      typeof food?.nama === "string" &&
      food.nama.toLowerCase().includes(cleanQuery)
  );
}

export function countFoodSummary(foods) {
  if (!Array.isArray(foods)) return { total: 0, tersedia: 0 };
  const total = foods.length;
  const tersedia = foods.filter((food) => Boolean(food?.tersedia)).length;
  return { total, tersedia };
}