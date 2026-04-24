"use client";

import { useEffect, useState } from "react";
import { getAnnonce } from "@/services/annonceService";
import type { Annonce } from "@/types/annonces";

// Cache module-level : persiste pendant toute la session navigateur
const cache = new Map<string, Annonce>();

interface UseAnnonceResult {
  annonce: Annonce | null;
  loading: boolean;
  error: string | null;
}

export function useAnnonce(id: string | undefined): UseAnnonceResult {
  // ✅ Initialisation directe depuis le cache dans useState — pas de setState dans l'effect
  const cached = id ? (cache.get(id) ?? null) : null;

  const [annonce, setAnnonce] = useState<Annonce | null>(cached);
  const [loading, setLoading] = useState<boolean>(cached === null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    let active = true;

    async function load() {
      try {
        const data = await getAnnonce(id!);
        if (!active) return;
        const result = data as Annonce;
        cache.set(id!, result);
        setAnnonce(result);
        setError(null);
      } catch {
        if (!active) return;
        // N'affiche l'erreur que si on n'a rien en cache à montrer
        if (!cache.has(id!)) {
          setError("Annonce introuvable.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [id]);

  return { annonce, loading, error };
}