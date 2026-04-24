export interface Image {
  small: string;
  medium: string;
  large: string;
  original: string;
  isMain: boolean;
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
  type: string;
  categorie: string;
  statut: string;
  quartier: string;
  ville: string;
  images: Image[];
  caracteristiques: Caracteristique[];
  userNom: string;
  createdAt: string;
  updatedAt: string;
  reference: string;
  userTelephone?: string;
}

export interface Meta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  count: number;
  nextPage: number | null;
  hasNextPage: boolean;
}

export interface AnnonceResponse {
  data: Annonce[];
  meta: Meta;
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


export interface ApiResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    count: number;
  };
}