"use client";

import { useEffect, useState } from "react";
import { Pencil, Trash2, Boxes, Wallet, TriangleAlert, PackageX } from "lucide-react";
import { hapusBarang, ringkasanStok, tambahBarang, ubahBarang } from "@/lib/barang";
import { formatRupiah } from "@/lib/format";
import { applyQuery } from "@/lib/query";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useDebounce } from "@/hooks/useDebounce";
import DialogKonfirmasi from "./DialogKonfirmasi";
import KartuStatistik from "./KartuStatistik";
import KontrolDaftar from "./KontrolDaftar";
import FormBarang from "./FormBarang";
import TabelData from "./TabelData";
import LabelStok from "./LabelStok";
import Paginasi from "./Paginasi";
import Tombol from "./Tombol";
import Link from "next/link";
import { NAMA_TOKO } from "@/lib/toko";

const KUERI_AWAL = { kata: "", kategori: "", urut: "nama-naik", halaman: 1 };

export default function ManajemenBarang({ barangAwal }) {
  const [daftar, setDaftar] = useLocalStorage("inventaris:barang", barangAwal);
  const [diedit, setDiedit] = useState(null);
  const [akanDihapus, setAkanDihapus] = useState(null);
  const [pesan, setPesan] = useState("");

  const [query, setQuery] = useState(KUERI_AWAL);
  const pauseWord = useDebounce(query.kata, 300);

  const ringkas = ringkasanStok(daftar);
  const hasil = applyQuery(daftar, { ...query, kata: pauseWord });

  useEffect(() => {
    document.title = `Barang (${daftar.length}) - ${NAMA_TOKO}`;
  }, [daftar.length]);

  const changeQuery = (update) => setQuery((lama) => ({ ...lama, ...update, halaman: 1 }));
  const switchPage = (hal) => setQuery((lama) => ({ ...lama, halaman: hal }));

  function kembalikanDataAwal() {
    setDaftar(barangAwal);
    setQuery(KUERI_AWAL);
    setPesan("Data dikembalikan ke 12 barang awal");
  }

  function simpan(isian) {
    if (diedit) {
      setDaftar((lama) => ubahBarang(lama, diedit.id, isian));
      setPesan(`${isian.nama} berhasil diperbarui`);
      setDiedit(null);
    } else {
      setDaftar((lama) => tambahBarang(lama, isian));
      setPesan(`${isian.nama} berhasil ditambahkan`);
    }
  }

  function konfirmasiHapus() {
    setDaftar((lama) => hapusBarang(lama, akanDihapus.id));
    setPesan(`${akanDihapus.nama} dihapus`);
    if (diedit?.id === akanDihapus.id) setDiedit(null);
    setAkanDihapus(null);
  }

  const kolom = [
    { kunci: "kode", judul: "Kode" },
    { 
      kunci: "nama", judul: "Nama Barang",
      tampil: (b) => (
        <Link href={`/barang/${b.id}`} className="font-medium text-teal-700 hover:underline">
        {b.nama}
        </Link>
      ) 
    },
    { kunci: "kategori", judul: "Kategori" },
    { kunci: "harga", judul: "Harga", rataKanan: true, tampil: (b) => formatRupiah(b.harga) },
    { kunci: "stok", judul: "Stok", tampil: (b) => <LabelStok stok={b.stok} /> },
    {
      kunci: "aksi",
      judul: "Aksi",
      tampil: (b) => (
        <div className="flex gap-1">
          <button
            onClick={() => setDiedit(b)}
            className="rounded p-2 text-teal-700 hover:bg-teal-50"
            aria-label={`Edit ${b.nama}`}
          >
            <Pencil size={16} aria-hidden="true" />
          </button>
          <button
            onClick={() => setAkanDihapus(b)}
            className="rounded p-2 text-red-600 hover:bg-red-50"
            aria-label={`Hapus ${b.nama}`}
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KartuStatistik label="Jenis Barang" nilai={ringkas.jumlahJenis} icon={Boxes} />
        <KartuStatistik label="Nilai Persediaan" nilai={formatRupiah(ringkas.nilaiPersediaan)} icon={Wallet} />
        <KartuStatistik
          label="Stok Menipis"
          nilai={ringkas.menipis}
          icon={TriangleAlert}
          peringatan={ringkas.menipis > 0}
        />
        <KartuStatistik label="Stok Habis" nilai={ringkas.habis} icon={PackageX} bahaya={ringkas.habis > 0} />
      </div>

      <FormBarang
        key={diedit?.id ?? "baru"}
        nilaiAwal={diedit}
        daftar={daftar}
        onSave={simpan}
        onCancel={() => setDiedit(null)}
      />

      {pesan && (
        <p role="status" className="rounded-lg bg-emerald-50 px-4 py-2 text-emerald-800">
          {pesan}
        </p>
      )}

      <KontrolDaftar query={query} onChange={changeQuery} />

      <p className="text-sm text-slate-600" aria-live="polite">
        {hasil.total === daftar.length ? `${hasil.total} barang` : `${hasil.total} dari ${daftar.length} barang cocok`}
      </p>

      <TabelData
        kolom={kolom}
        data={hasil.data}
        pesanKosong={
          daftar.length === 0
            ? "Belum ada barang. Tambahkan lewat form diatas"
            : "Tidak ada barang yang cocok dengan pencarian"
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Paginasi halaman={hasil.halaman} totalHalaman={hasil.totalHalaman} onMove={switchPage} />
        <Tombol varian="garis" type="button" onClick={kembalikanDataAwal}>
          Kembalikan data awal
        </Tombol>
      </div>

      {akanDihapus && (
        <DialogKonfirmasi
          judul="Hapus Barang?"
          pesan={`${akanDihapus.nama} (${akanDihapus.kode}) akan dihapus dari daftar`}
          onYes={konfirmasiHapus}
          onCancel={() => setAkanDihapus(null)}
        />
      )}
    </div>
  );
}
