import Link from "next/link";
import { daftarBarang } from "@/lib/data-barang";
import { Boxes, PackageX, TriangleAlert, Wallet } from "lucide-react";
import { formatRupiah } from "@/lib/format";
import LabelStok from "@/components/LabelStok";
import KartuStatistik from "@/components/KartuStatistik";
import { ringkasanStok, statusStok } from "@/lib/barang";
import { NAMA_TOKO } from "@/lib/toko";

export default function Home() {
  const ringkas = ringkasanStok(daftarBarang);
  const perluDiisi = daftarBarang.filter((b) => statusStok(b.stok) !== "tersedia").sort((a, b) => a.stok - b.stok)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Selamat Datang di {NAMA_TOKO}</h1>
        <p className="text-slate-600">Ringkasan persediaan dari data awal di server</p>
      </div>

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

      <section aria-labelledby="judul-perlu-diisi">
        <h2 id="judul-perlu-diisi" className="mb-3 text-lg font-bold">Perlu diisi ulang ({perluDiisi.length})</h2>
        <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {perluDiisi.map((b) => (
            <li key={b.id} className="flex items-center justify-between px-4 py-3">
              <Link href={`/barang/${b.id}`} className="font-medium text-teal-700 hover:underline">
                {b.nama}
              </Link>
              <LabelStok stok={b.stok}/>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/barang" className="rounded-lg bg-teal-700 px-4 py-2 font-semibold text-white hover:bg-teal-800">
          Kelola Barang
        </Link>
        <Link href="/kasir" className="rounded-lg border border-teal-700 px-4 py-2 font-semibold text-teal-700 hover:bg-teal-50">
          Buka Kasir
        </Link>
      </div>
    </div>
  );
}
