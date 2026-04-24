"use client";

import { useEffect } from "react";
import { Annonce } from "@/types/annonces";
import { useAnnonces } from "@/context/AnnonceContext";
import AnnonceCard from "./AnnonceCardNew";

interface AnnonceGridProps {
  initialData: Annonce[];
}

export default function AnnonceGrid({ initialData }: AnnonceGridProps) {
  const { annonces, setAnnonces, loading } = useAnnonces();

  // Synchronisation silencieuse avec le serveur
  useEffect(() => {
    if (initialData && annonces.length === 0) {
      setAnnonces(initialData);
    }
  }, [initialData, setAnnonces, annonces.length]);

  // On utilise initialData si le context est encore vide pour éviter le flash blanc
  const displayData = annonces.length > 0 ? annonces : initialData;

  // On n'affiche le loader que si on cherche activement (via le Hero) 
  // et qu'on n'a vraiment rien à montrer
  if (loading && displayData.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <div className="w-8 h-8 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin" />
        <p className="text-gray-400 text-sm font-medium">Recherche en cours...</p>
      </div>
    );
  }

  return (
   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10 px-4 md:px-12">
    {displayData.map((annonce) => (
      <AnnonceCard key={annonce.id} annonce={annonce} />
    ))}

    {displayData.length === 0 && !loading && (
      <div className="col-span-full text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-100">
        <p className="text-gray-500 font-medium">
          Aucun bien ne correspond à vos critères.
        </p>
        <p className="text-gray-400 text-xs mt-1">
          {"Essayez de modifier vos filtres ou d'élargir votre zone de recherche."}
        </p>
      </div>
    )}
  </div>
  );
}