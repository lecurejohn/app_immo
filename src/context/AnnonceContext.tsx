// src/context/AnnonceContext.tsx
"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Annonce, AnnonceFilters } from '@/types/annonces';

interface AnnonceContextType {
  annonces: Annonce[];
  setAnnonces: (data: Annonce[]) => void;
  filters: AnnonceFilters;
  setFilters: (filters: AnnonceFilters) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

const AnnonceContext = createContext<AnnonceContextType | undefined>(undefined);

export function AnnonceProvider({ children }: { children: ReactNode }) {
  const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [filters, setFilters] = useState<AnnonceFilters>({ page: 1, limit: 20 });
  const [loading, setLoading] = useState(false);

  return (
    <AnnonceContext.Provider value={{ annonces, setAnnonces, filters, setFilters, loading, setLoading }}>
      {children}
    </AnnonceContext.Provider>
  );
}

export const useAnnonces = () => {
  const context = useContext(AnnonceContext);
  if (!context) throw new Error("useAnnonces doit être utilisé dans AnnonceProvider");
  return context;
};