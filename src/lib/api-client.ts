// src/lib/api-client.ts


const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function apiClient<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, config);

    if (!response.ok) {
      // Gestion des erreurs HTTP (404, 500, etc.)
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Erreur HTTP: ${response.status}`);  
    }

    return await response.json();
  } catch (error) {
    console.error("API_CLIENT_ERROR:", error);
    throw error;
  }
}