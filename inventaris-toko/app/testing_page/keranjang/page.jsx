"use client";
import { useReducer } from "react";

const TINGKAT_DISKON = [
  { minimal: 200000, persen: 15 },
  { minimal: 100000, persen: 10 },
  { minimal: 50000, persen: 5 },
];

const KERANJANG_AWAL = { item: [] };

function keranjangReducer(state, action) {
  switch (action.type) {
    case "tambah":
      const { barang } = action;
      if (barang.stok <= 0) return state;
      const ada = state.item.find((i) => i.id === barang.id);

      if (ada) {
        if (ada.jumlah >= barang.stok) return state;
        return { ...state, item: state.item.map((i) => (i.id === barang.id ? { ...i, jumlah: i.jumlah + 1 } : i)) };
      }

      const { id, kode, nama, harga, stok, satuan } = barang;
      return { ...state, item: [...state.item, { id, kode, nama, harga, stok, satuan, jumlah: 1 }] };

    case "ubahJumlah":
      const jumlah = Math.floor(Number(action.jumlah));
      if (!Number.isFinite(jumlah) || jumlah <= 0) {
        return { ...state, item: [...state.item.filter((i) => i.id !== action.id)] };
      }
      return {
        ...state,
        item: [...state.item.map((i) => (i.id === action.id ? { ...i, jumlah: Math.min(jumlah, i.stok) } : i))],
      };

    case "hapus":
      return { ...state, item: [...state.item.filter((i) => i.id !== action.id)] };
    case "kosongkan":
      return KERANJANG_AWAL;
    default:
      throw new Error("Action tidak dikenal: " + action.type);
  }
}

function persenDiskon(subtotal) {
  return TINGKAT_DISKON.find((t) => subtotal >= t.minimal)?.persen ?? 0;
}

function hitungRingkasan(item) {
  const jumlahUnit = item.reduce((t, i) => t + i.jumlah, 0);
  const subtotal = item.reduce((t, i) => t + i.harga * i.jumlah, 0);
  const persen = persenDiskon(subtotal);
  const diskon = Math.round((subtotal * persen) / 100);
  return { jumlahUnit, subtotal, persen, diskon, total: subtotal - diskon };
}

function kurangiStok(daftar, item) {
  return daftar.map((b) => {
    const dibeli = item.find((i) => i.id === b.id);
    return dibeli ? { ...b, stok: b.stok - dibeli.jumlah } : b;
  });
}

function menujuDiskonBerikutnya(subtotal) {
  const berikut = [...TINGKAT_DISKON].reverse().find((t) => subtotal < t.minimal);
  return berikut ? { kurang: berikut.minimal - subtotal, persen: berikut.persen } : null;
}

const BARANG = [
  { id: 2, kode: "ATK-002", nama: "Pensil", harga: 3000, stok: 0, satuan: "pcs" },
  { id: 4, kode: "ATK-004", nama: "Spidol", harga: 5000, stok: 10, satuan: "pcs" },
  { id: 8, kode: "MNM-002", nama: "Mineral", harga: 3000, stok: 15, satuan: "botol" },
  { id: 10, kode: "KBR-002", nama: "Pasta Gigi", harga: 13000, stok: 3, satuan: "tube" },
  { id: 12, kode: "KBR-003", nama: "Sunlight", harga: 10000, stok: 18, satuan: "botol" },
];

const rp = (n) => "Rp " + n.toLocaleString("id-ID");

export default function KeranjangaDemo() {
  const [state, dispatch] = useReducer(keranjangReducer, KERANJANG_AWAL);
  const r = hitungRingkasan(state.item);
  const berikut = menujuDiskonBerikutnya(r.subtotal);

  return (
    <div className="grid grid-cols-2 gap-4 text-sm">
      <ul className="space-y-1">
        {BARANG.map((b) => (
          <li key={b.id} className="flex items-center justify-between rounded border bg-white p-2">
            <span>{b.nama}</span>
            <span className="text-slate-500">
              {rp(b.harga)} - stok {b.stok} {b.satuan}
            </span>
            <button
              onClick={() => dispatch({ type: "tambah", barang: b })}
              disabled={b.stok === 0}
              className="rounded bg-teal-700 px-2 disabled:bg-teal-100 disabled:cursor-not-allowed"
            >
              +
            </button>
          </li>
        ))}
      </ul>
      <div className="space-y-2">
        {state.item.length === 0 && <p className="text-slate-500">Keranjang Kosong</p>}
        {state.item.map((i) => (
          <div className="flex items-center gap-1">
            <span className="flex-1">{i.nama}</span>
            <input
              type="number"
              value={i.jumlah}
              onChange={(e) => dispatch({ type: "ubahJumlah", id: i.id, jumlah: e.target.value })}
              className="w-14 rouneded border px-1"
            />
            <button className="text-red-600" onClick={() => dispatch({ type: "hapus", id: i.id })}>
              x
            </button>
          </div>
        ))}
        <div className="rounded border bg-white p-2">
          <p>Subtotal: {rp(r.subtotal)}</p>
          <p className="text-emerald-700">
            Diskon {r.persen}%: - {rp(r.diskon)}
          </p>
          <p className="text-lg font-bold">Total: {rp(r.total)}</p>
          {berikut && r.subtotal > 0 && (
            <p>
              Belanja {rp(berikut.kurang)} lagi untuk diskon {berikut.persen}%
            </p>
          )}
        </div>
        <button className="rounded border px-2" onClick={() => dispatch({ type: "kosongkan" })}>
          kosongkan
        </button>
      </div>
    </div>
  );
}
