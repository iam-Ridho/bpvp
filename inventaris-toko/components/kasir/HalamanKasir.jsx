"use client";

import { KeranjangProvider } from "@/context/KeranjangContext";
import { useFetch } from "@/hooks/useFetch";
import Kasir from "./Kasir";
import Tombol from "../Tombol";

export default function HalamanKasir({ sumber = "/data/barang.json" }) {
  const { data, memuat, error, muatUlang } = useFetch(sumber);

  if (memuat)
    return (
      <p aria-busy="true" className="text-slate-600">
        Memuat data barang...
      </p>
    );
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

  return (
    <KeranjangProvider>
      <Kasir barangAwal={data} />
    </KeranjangProvider>
  );
}
