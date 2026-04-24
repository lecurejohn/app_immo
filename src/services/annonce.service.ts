// src/services/annonce.service.ts
import { apiClient } from "@/lib/api-client";
import { Annonce, ApiResponse } from "@/types/annonces";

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
  sort_by?: 'createdAt' | 'prix';
  sort_order?: 'ASC' | 'DESC';
}

// Helper pour construire les paramètres d'URL
function buildUrlParams(filters?: AnnonceFilters): URLSearchParams {
  const params = new URLSearchParams();
  
  if (filters?.type_id) params.append('type_id', String(filters.type_id));
  if (filters?.categorie_id) params.append('categorie_id', String(filters.categorie_id));
  if (filters?.prix_min) params.append('prix_min', String(filters.prix_min));
  if (filters?.prix_max) params.append('prix_max', String(filters.prix_max));
  if (filters?.quartier_id) params.append('quartier_id', String(filters.quartier_id));
  if (filters?.ville_id) params.append('ville_id', String(filters.ville_id));
  if (filters?.search) params.append('search', filters.search);
  if (filters?.page) params.append('page', String(filters.page));
  if (filters?.limit) params.append('limit', String(filters.limit));
  if (filters?.sort_by) params.append('sort_by', filters.sort_by);
  if (filters?.sort_order) params.append('sort_order', filters.sort_order);
  
  return params;
}

export const AnnonceService = {
  // Liste publique avec filtres
  getPublicList: async (filters?: AnnonceFilters): Promise<ApiResponse<Annonce>> => {
    const params = buildUrlParams(filters);
    const queryString = params.toString();
    const url = queryString ? `/annonces?${queryString}` : '/annonces';
    return apiClient<ApiResponse<Annonce>>(url);
  },

  // Détail d'une annonce
  getById: async (id: number): Promise<Annonce> => {
    // return apiClient<Annonce>(`/annonces/${id}`);
     try {
        console.log(`Fetching annonce ${id}...`);
        const result = await apiClient<Annonce>(`/annonces/${id}`);
        console.log('Result:', result);
        return result;
      } catch (error) {
        console.error(`Error fetching annonce ${id}:`, error);
        throw error;
      }
  },
  

  // Dernières annonces
  getLatest: async (limit: number = 6): Promise<Annonce[]> => {
    const response = await apiClient<ApiResponse<Annonce>>(`/annonces?limit=${limit}&sort_by=createdAt&sort_order=DESC`);
    return response.data;
  },
};