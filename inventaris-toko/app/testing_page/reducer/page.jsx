"use client";

import { useReducer, useState } from "react";

function penghitungReducer(state, action) {
  switch (action.type) {
    case "tambah":
      return { ...state, nilai: state.nilai + state.langkah };
    case "kurang":
      return { ...state, nilai: Math.max(0, state.nilai - state.langkah) };
    case "aturLangkah":
      return { ...state, langkah: action.langkah };
    case "reset":
      return { nilai: 0, langkah: 1 };
    default:
      throw new Error("Aksi tidak dikenal: " + action.type);
  }
}

export default function Penghitung() {
  const [state, dispatch] = useReducer(penghitungReducer, { nilai: 0, langkah: 1 });
  const [riwayat, setRiwayat] = useState([]);

  function kirim(action) {
    dispatch(action);
    setRiwayat((r) => [JSON.stringify(action), ...r].slice(0, 6));
  }

  return (
    <div className="space-y-3">
      <p className="text-4xl font-bold">{state.nilai}</p>
      <div className="flex flex-wrap items-center gap-2">
        <button className="rounded bg-teal-600 px-3 py-1 text-white" onClick={() => kirim({ type: "tambah" })}>
          + {state.langkah}
        </button>
        <button className="rounded bg-teal-600 px-3 py-1 text-white" onClick={() => kirim({ type: "kurang" })}>
          - {state.langkah}
        </button>
        <button className="rounded bg-teal-600 px-3 py-1 text-white" onClick={() => kirim({ type: "bagi" })}>
          / {state.langkah}
        </button>
        <select
          className="rounded border px-2 py-1"
          value={state.langkah}
          onChange={(e) => kirim({ type: "aturLangkah", langkah: Number(e.target.value) })}
        >
          {[1, 5, 10].map((n) => (
            <option key={n} value={n}>
              langkah {n}{" "}
            </option>
          ))}
        </select>
        <button className="rounded border px-3 py-1" onClick={() => kirim({ type: "reset" })}>
          Reset
        </button>
      </div>
      <div className="rounded bg-slate-900 p-2 font-mono text-xs text-slate-100">
        <p className="text-slate-400">Aksi yang dikirim (terbaru diatas)</p>
        {riwayat.map((r, i) => (
          <p key={i}>dispatch({r})</p>
        ))}
      </div>
    </div>
  );
}
