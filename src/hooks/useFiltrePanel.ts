// src/hooks/useFiltrePanel.ts
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export interface FiltreState {
  pays_id: number | null;
  ville_id: number | null;
  quartier_id: number | null;
  type_id: number | null;
  categories_ids: number[];
  prix_min: number | null;
  prix_max: number | null;
  caracteristiques_ids: number[];
}

const initialState: FiltreState = {
  pays_id: null,
  ville_id: null,
  quartier_id: null,
  type_id: null,
  categories_ids: [],
  prix_min: null,
  prix_max: null,
  caracteristiques_ids: [],
};

export function useFiltrePanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<FiltreState>(initialState);
  const router = useRouter();

  // Empêcher le scroll du body quand le panel est ouvert
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const openPanel = () => setIsOpen(true);
  const closePanel = () => setIsOpen(false);

  const updateFilter = <K extends keyof FiltreState>(
    key: K,
    value: FiltreState[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(initialState);
  };

  const applyFilters = () => {
    // Construire l'URL avec les filtres
    const params = new URLSearchParams();
    
    if (filters.pays_id) params.set('pays_id', String(filters.pays_id));
    if (filters.ville_id) params.set('ville_id', String(filters.ville_id));
    if (filters.quartier_id) params.set('quartier_id', String(filters.quartier_id));
    if (filters.type_id) params.set('type_id', String(filters.type_id));
    if (filters.categories_ids.length > 0) {
      params.set('categorie_id', String(filters.categories_ids[0]));
    }
    if (filters.prix_min) params.set('prix_min', String(filters.prix_min));
    if (filters.prix_max) params.set('prix_max', String(filters.prix_max));
    
    router.push(`/recherche?${params.toString()}`);
    closePanel();
  };

  return {
    isOpen,
    openPanel,
    closePanel,
    filters,
    updateFilter,
    resetFilters,
    applyFilters,
  };
}