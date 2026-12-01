import { describe, expect, it } from "vitest";

function hitungSubtotal(item) {
  return item.reduce((t, i) => t + i.harga * i.jumlah, 0);
}

describe("hitungSubtotal", () => {
  it("menjumlah harga x jumlah semua item", () => {
    // Arrange: siapkan data
    const item = [
      { nama: "sabun mandi", harga: 4500, jumlah: 2 },
      { nama: "teh botol", harga: 5000, jumlah: 3 },
    ];
    // Act: jalankan fungsi
    const hasil = hitungSubtotal(item);

    // Assert: bandingkan dengan harapan
    expect(hasil).toBe(27000);
  });

  it("keranjang kosong berniali 0", () => {
    expect(hitungSubtotal([])).toBe(0);
  });

  it("contoh test yang GAGAL: harapan salah hitung", () => {
    expect(hitungSubtotal([{ harga: 15000, jumlah: 3 }])).toBe(4000);
  });
});
