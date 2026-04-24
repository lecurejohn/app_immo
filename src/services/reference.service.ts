// src/services/reference.service.ts
import { apiClient } from "@/lib/api-client";

export interface Pays {
  id: number;
  nom: string;
}

export interface Ville {
  id: number;
  nom: string;
  pays_id: number;
  pays_nom: string;
}

export interface Quartier {
  id: number;
  nom: string;
  ville_id: number;
  ville_nom: string;
}

export interface LieuSuggestion {
  type: 'ville' | 'quartier';
  id: number;
  nom: string;
  display: string;
  sous_titre: string;
  ville_id?: number;
  ville_nom?: string;
}

export interface TypeAnnonce {
  id: number;
  libelle: string;
}

export interface CategorieAnnonce {
  id: number;
  libelle: string;
}

export interface Caracteristique {
  id: number;
  nom: string;
  valeur: string | null;
}

export interface ReferenceData {
  pays: Pays[];
  types: TypeAnnonce[];
  categories: CategorieAnnonce[];
}

export const ReferenceService = {
  // Récupère Pays, Types et Catégories (existant)
  getInitData: async (): Promise<ReferenceData> => {
    const [pays, types, categories] = await Promise.all([
      apiClient<Pays[]>("/pays"),
      apiClient<TypeAnnonce[]>("/type-annonce"),
      apiClient<CategorieAnnonce[]>("/categorie-annonce"),
    ]);
    
    return { pays, types, categories };
  },

  // NOUVEAU - Récupérer tous les pays
  getPays: async (): Promise<Pays[]> => {
    return apiClient<Pays[]>("/pays");
  },

  // NOUVEAU - Récupérer tous les types d'annonce
  getTypeAnnonce: async (): Promise<TypeAnnonce[]> => {
    return apiClient<TypeAnnonce[]>("/type-annonce");
  },

  // NOUVEAU - Récupérer toutes les catégories d'annonce
  getCategorieAnnonce: async (): Promise<CategorieAnnonce[]> => {
    return apiClient<CategorieAnnonce[]>("/categorie-annonce");
  },

  // NOUVEAU - Recherche de lieu (villes + quartiers)
  rechercheLieu: async (paysId: number, term: string): Promise<LieuSuggestion[]> => {
    if (term.length < 2 || !paysId) return [];
    return apiClient<LieuSuggestion[]>(`/recherche-lieu?pays_id=${paysId}&q=${encodeURIComponent(term)}`);
  },

  // NOUVEAU - Récupérer toutes les villes d'un pays
  getVilles: async (paysId: number): Promise<Ville[]> => {
    return apiClient<Ville[]>(`/villes?pays_id=${paysId}`);
  },

  // NOUVEAU - Récupérer tous les quartiers d'une ville
  getQuartiers: async (villeId: number): Promise<Quartier[]> => {
    return apiClient<Quartier[]>(`/quartiers?ville_id=${villeId}`);
  },

  // NOUVEAU - Récupérer toutes les caractéristiques (équipements)
  getCaracteristiques: async (): Promise<Caracteristique[]> => {
    return apiClient<Caracteristique[]>("/caracteristiques");
  },
};