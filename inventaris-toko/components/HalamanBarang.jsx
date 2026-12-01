"use client";

import { useFetch } from "@/hooks/useFetch";
import Tombol from "./Tombol";
import ManajemenBarang from "./ManajemenBarang";

export default function HalamanBarang({ sumber = "/data/barang.json" }) {
  const { data, memuat, error, muatUlang } = useFetch(sumber);

  if (memuat) {
    return (
      <div aria-busy="true" className="space-y-3">
        <p className="text-slate-600">Memuat data barang...</p>
        {[1, 2, 3].map((n) => (
          <div key={n} className="h-12 animate-pulse rounded-lg bg-slate-200" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div role="alert" className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-800 ">
        <p className="font-semibold">Gagal memuat data barang</p>
        <p className="text-sm">{error}</p>
        <div className="mt-3">
          <Tombol onClick={muatUlang}>Coba Lagi</Tombol>
        </div>
      </div>
    );
  }

  return <ManajemenBarang barangAwal={data} />;
}
