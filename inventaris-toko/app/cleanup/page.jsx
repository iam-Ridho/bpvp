"use client";

import { useEffect, useState } from "react";
import UjiDebounce from "@/latihan/uji-debounce.mjs";

function Jam({ useCleanup }) {
  const [detik, setDetik] = useState(0);
  useEffect(() => {
    console.log("Pasang interval");
    const id = setInterval(() => setDetik((d) => d + 1), 1000);
    if (useCleanup)
      return () => {
        console.log("hapus interval");
        clearInterval(id);
      };
  }, [useCleanup]);

  return <p className="font-mono text-3xl">{detik} detik</p>;
}

export default function DemoCleanup() {
  const [tampil, setTampil] = useState(true);
  const [cleanup, setCleanup] = useState(true);
  return (
    <div className="space-y-3">
      <label className="block">
        <input type="checkbox" checked={cleanup} onChange={(e) => setCleanup(e.target.checked)} />
        Pakai Cleanup
      </label>
      <button className="rounded border px-3 py-1" onClick={() => setTampil(!tampil)}>
        {tampil ? "Lepas Jam" : "Pasang Jam"}
      </button>
      {tampil && <Jam key={String(cleanup)} useCleanup={cleanup} />}
      <p className="text-sm text-slate-500">
        Matikan cleanup, lalu lepas dan pasang jam beberapa kali: interval lama tetap berjalan (lihat log dan kecepatan
        jam)
      </p>
      {/* <UjiDebounce /> */}
    </div>
  );
}
