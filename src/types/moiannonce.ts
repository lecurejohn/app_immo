// src/types/annonce.ts

export interface AnnonceImage {
  id: number;
  url: string;                    // chemin original (ex: /uploads/annonces/xxx.jpg)
  thumbnailSmall: string | null;  // champ réel de l'entité Symfony
  thumbnailMedium: string | null; // champ réel de l'entité Symfony
  thumbnailLarge: string | null;  // champ réel de l'entité Symfony
  isMain: boolean;
  position: number;
}

export interface Caracteristique {
  id: number;
  nom: string;
  valeur: string | null;
}

export interface Annonce {
  id: number;
  titre: string;
  prix: number;
  description: string;
  nombreChambres: number | null;
  nombreSalons: number | null;
  nombreSallesBain: number | null;
  surface: number | null;
  meuble: boolean;
  avanceMois: number | null;
  cautionMois: number | null;
  fraisAgence: number | null;
  prixVisite: number | null;
  reference: string;
  createdAt: string;
  updatedAt: string | null;

  typeAnnonce: {
    id: number;
    libelle: string;
  };
  categorieAnnonce: {
    id: number;
    libelle: string;
  };
  statutAnnonce: {
    id: number;
    libelle: string;
  };
  quartier: {
    id: number;
    nom: string;
    ville: {
      id: number;
      nom: string;
      pays: {
        id: number;
        nom: string;
      };
    };
  };
  user: {
    id: number;
    username: string;
    email: string;
    phone?: string;
  };

  images: AnnonceImage[];
  caracteristiques: Caracteristique[];
}

export interface ApiResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    count: number;
  };
}

export interface AnnonceFilters {
  type_id?: number;
  categorie_id?: number;
  prix_min?: number;
  prix_max?: number;
  quartier_id?: number;
  ville_id?: number;
  search?: string;
  page?: number;
  limit?: number;
  sort_by?: "createdAt" | "prix";
  sort_order?: "ASC" | "DESC";
}