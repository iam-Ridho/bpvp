"use client";

import { useEffect, useRef, useState } from "react";

function Pemantau({ nama, nilai, deps }) {
  const hitung = useRef(0);
  const span = useRef(null);
  useEffect(
    () => {
      hitung.current += 1;
      span.current.textContent = hitung.current; // efek menulis langsung ke DOM
      console.log(nama + ": efek berjalan");
    },
    deps === "kosong" ? [] : deps === "nilai" ? [nilai] : undefined,
  );

  return (
    <li>
      <b>{nama}</b> - efek berjalan <span ref={span}>0</span>x
    </li>
  );
}

export default function DemoDeps() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <button className="rounded bg-teal-700 px-3 py-1 text-white" onClick={() => setA(a + 1)}>
          Ubah a ({a})
        </button>
        <button className="rounded bg-blue-700 px-3 py-1 text-white" onClick={() => setB(b + 1)}>
          Ubah b ({b})
        </button>
        <button></button>
      </div>
      <ul className="space-y-1">
        <Pemantau nama="useEffect(fn, [])" deps="kosong" nilai={a} />
        <Pemantau nama="useEffect(fn, [a])" deps="nilai" nilai={a} />
        <Pemantau nama="useEffect(fn) // tanpa array" deps="tanpa" nilai={a} />
      </ul>
      <p className="text-sm text-slate-500">
        Efek tanpa array berjalan setiap render, termasuk saat b berubah. Jika efek itu mengubah state, terjadilah
        render tanpa akhir
      </p>
    </div>
  );
}
