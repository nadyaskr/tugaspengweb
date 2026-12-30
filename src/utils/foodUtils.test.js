import { describe, it, expect } from "vitest";
import {
  validateFoodInput,
  filterFoods,
  countFoodSummary,
} from "./foodUtils.js";

describe("validateFoodInput", () => {
  it("mengembalikan valid untuk nama dan harga yang benar (happy path)", () => {
    const nama = "  Nasi Ayam Bakar  ";
    const harga = "18000";

    const result = validateFoodInput(nama, harga);

    expect(result).toEqual({
      valid: true,
      nama: "Nasi Ayam Bakar",
      harga: 18000,
      error: "",
    });
  });

  it("menolak harga 0 atau negatif (edge case)", () => {
    const nama = "Tempe Orek";
    const harga = "-5000";

    const result = validateFoodInput(nama, harga);

    expect(result.valid).toBe(false);
    expect(result.error).toBe("Harga harus lebih dari 0.");
  });

  it("menolak nama kosong atau hanya spasi", () => {
    const nama = "   ";
    const harga = "10000";

    const result = validateFoodInput(nama, harga);

    expect(result.valid).toBe(false);
    expect(result.error).toBe("Nama makanan wajib diisi.");
  });
});

describe("filterFoods", () => {
  const sampleFoods = [
    { id: 1, nama: "Nasi Ayam Bakar", tersedia: true },
    { id: 2, nama: "Ayam Geprek", tersedia: true },
    { id: 3, nama: "Es Teh Manis", tersedia: false },
  ];

  it("memfilter makanan secara case-insensitive (happy path)", () => {
    const query = "ayam";

    const result = filterFoods(sampleFoods, query);

    expect(result).toHaveLength(2);
    expect(result.map((f) => f.nama)).toEqual(["Nasi Ayam Bakar", "Ayam Geprek"]);
  });

  it("mengembalikan semua data saat query kosong atau spasi (edge case)", () => {
    const query = "   ";

    const result = filterFoods(sampleFoods, query);

    expect(result).toHaveLength(3);
  });

  it("mengembalikan array kosong jika input foods bukan array", () => {
    const invalidFoods = null;
    const query = "ayam";

    const result = filterFoods(invalidFoods, query);

    expect(result).toEqual([]);
  });
});

describe("countFoodSummary", () => {
  it("menghitung total dan jumlah tersedia dengan benar (happy path)", () => {
    const sampleFoods = [
      { id: 1, nama: "Nasi Ayam Bakar", tersedia: true },
      { id: 2, nama: "Es Teh Manis", tersedia: false },
      { id: 3, nama: "Tempe Orek", tersedia: true },
    ];

    const result = countFoodSummary(sampleFoods);

    expect(result).toEqual({ total: 3, tersedia: 2 });
  });

  it("mengembalikan 0 semua untuk array kosong (edge case)", () => {
    const emptyFoods = [];

    const result = countFoodSummary(emptyFoods);

    expect(result).toEqual({ total: 0, tersedia: 0 });
  });

  it("mengembalikan 0 semua jika input bukan array", () => {
    const invalidFoods = undefined;

    const result = countFoodSummary(invalidFoods);

    expect(result).toEqual({ total: 0, tersedia: 0 });
  });
});