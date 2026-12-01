"use client";

import { KATEGORI } from "@/lib/data-barang";
import { PILIHAN_URUT } from "@/lib/query";
import { Search } from "lucide-react";

export default function KontrolDaftar({ query, onChange }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <label className="relative sm:col-span-1">
        <span className="sr-only">Cari nama atau kode</span>
        <Search size={16} className="absolute left-3 top-3 text-slate-400" aria-hidden="true" />
        <input
          type="search"
          value={query.kata}
          onChange={(e) => onChange({ kata: e.target.value })}
          placeholder="Cari nama atau kode..."
          className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3"
        />
      </label>
      <label className="flex flex-col">
        <span className="sr-only">Kategori</span>
        <select
          value={query.kategori}
          onChange={(e) => onChange({ kategori: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2"
        >
          <option value="">Semua Kategori</option>
          {KATEGORI.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col">
        <span className="sr-only">Urutkan</span>
        <select
          value={query.urut}
          onChange={(e) => onChange({ urut: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2"
        >
          {Object.entries(PILIHAN_URUT).map(([nilai, p]) => (
            <option key={nilai} value={nilai}>
              {p.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
