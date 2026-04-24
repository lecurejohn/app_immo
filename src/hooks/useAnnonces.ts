"use client";
import { useEffect, useRef, useState } from "react";
import { getAnnonces } from "@/services/annonceService";
import type { Annonce, Meta } from "@/types/annonces";

export function useAnnonces() {
  const [data, setData] = useState<Annonce[]>([]);
  const [meta, setMeta] = useState<Meta | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasNextPage = meta?.hasNextPage ?? false;

  // ✅ On track les pages déjà chargées pour éviter les doublons
  const loadedPages = useRef<Set<number>>(new Set());

  useEffect(() => {
    // ✅ Si la page a déjà été chargée (ex: StrictMode double-call), on skip
    if (loadedPages.current.has(page)) return;

    let active = true;

    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await getAnnonces(page);
        if (!active) return;

        // ✅ On marque la page comme chargée
        loadedPages.current.add(page);

        setData((prev) => {
          if (page === 1) return res.data;

          // ✅ Dédoublonnage par id au cas où
          const existingIds = new Set(prev.map((a) => a.id));
          const newItems = res.data.filter((a) => !existingIds.has(a.id));
          return [...prev, ...newItems];
        });

        setMeta(res.meta);
      } catch (e) {
        if (!active) return;
        setError(e instanceof Error ? e.message : "Erreur inconnue");
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    return () => { active = false; };
  }, [page]);

  return { data, meta, page, setPage, loading, error, hasNextPage };
}