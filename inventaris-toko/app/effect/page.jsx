"use client";

import { useEffect, useState } from "react";

export default function JudulTab() {
  const [jumlah, setJumlah] = useState(12);

  useEffect(() => {
    console.log("efek berjalan, jumlah: ", jumlah);
    document.title = `Inventaris (${jumlah}) barang`;
  }, [jumlah]);

  return (
    <div className="space-y-3">
      <p className="text-2xl font-bold">{jumlah} barang</p>
      <button
        onClick={() => {
          setJumlah(jumlah + 1);
        }}
        className="rounded bg-teal-700 px-4 py-3 text-white"
      >
        Tambah
      </button>
      <p>Lihat log dibawah: efek berjalan setelah setiap perubahn jumlah</p>
    </div>
  );
}
