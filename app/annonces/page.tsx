"use client";

import { useEffect, useRef } from "react";
import { useAnnonces } from "@/hooks/useAnnonces";
import AnnonceCard from "@/components/annonces/AnnonceCardNew";

export default function AnnoncesPage() {
  const { data, loading, error, setPage, hasNextPage } = useAnnonces();

  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // ✅ Refs pour éviter de recréer l'observer à chaque render
  const hasNextPageRef = useRef(hasNextPage);
  const loadingRef = useRef(loading);

  useEffect(() => { hasNextPageRef.current = hasNextPage; }, [hasNextPage]);
  useEffect(() => { loadingRef.current = loading; }, [loading]);

  // ✅ L'observer se monte une seule fois
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          hasNextPageRef.current &&
          !loadingRef.current
        ) {
          setPage((prev) => prev + 1);
        }
      },
      { rootMargin: "200px", threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [setPage]);

  return (
    <div className="max-w-7xl mx-auto px-8 py-10">
      <h1 className="text-2xl font-bold mb-6 text-app-primary">Annonces disponibles</h1>

      {error && (
        <p className="text-red-500 mb-4">{error}</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:px-12 py-6 mx-auto ">
        {data.map((annonce) => (
          <AnnonceCard key={annonce.id} annonce={annonce} />
        ))}
      </div>

      {loading && (
        <div className="flex justify-center mt-8">
          <div className="w-8 h-8 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
        </div>
      )}

      {/* Sentinel — élément observé pour déclencher le chargement */}
      <div ref={sentinelRef} className="h-10 w-full" />

      {!hasNextPage && !loading && data.length > 0 && (
        <p className="text-center text-gray-400 mt-6 text-sm">
          Vous avez vu toutes les annonces ({data.length})
        </p>
      )}
    </div>
  );
}