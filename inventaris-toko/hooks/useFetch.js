"use client";

import { useEffect, useState } from "react";

export function useFetch(url) {
  const [hasil, setHasil] = useState({ data: null, memuat: true, error: null });
  const [percobaan, setPercobaan] = useState(0);

  useEffect(() => {
    const pengendali = new AbortController();

    async function ambil() {
      try {
        const res = await fetch(url, { signal: pengendali.signal });
        if (!res.ok) throw new Error(`Server listening ${res.status}`);
        const data = await res.json();
        setHasil({ data, memuat: false, error: null });
      } catch (err) {
        if (err.name === "AbortError") return;
        setHasil({ data, memuat: false, error: err.message });
      }
    }

    ambil();
    return () => pengendali.abort();
  }, [url, percobaan]);

  function muatUlang() {
    setHasil({ data: null, memuat: true, error: null });
    setPercobaan((n) => n + 1);
  }

  return { ...hasil, muatUlang };
}
