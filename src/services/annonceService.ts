import { apiClient } from "@/lib/api-client";
import type { AnnonceResponse } from "@/types/annonces";

export async function getAnnonces(page: number = 1, limit: number = 12) {
  return apiClient<AnnonceResponse>(`/annonces?page=${page}&limit=${limit}`);
}

export async function getAnnonce(id: number | string) {
  return apiClient(`/annonces/${id}`);
}