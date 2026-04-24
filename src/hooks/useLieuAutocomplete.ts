// src/hooks/useLieuAutocomplete.ts
import { useState, useEffect, useCallback, useRef } from 'react';
import { ReferenceService, LieuSuggestion } from '@/services/reference.service';

export function useLieuAutocomplete(paysId: number | null) {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [suggestions, setSuggestions] = useState<LieuSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedLieu, setSelectedLieu] = useState<LieuSuggestion | null>(null);
  const debounceTimeout = useRef<NodeJS.Timeout | null>(null);

  const searchLieu = useCallback(async (term: string) => {
    if (!paysId || term.length < 2) {
      setSuggestions([]);
      return;
    }

    setLoading(true);
    try {
      const results = await ReferenceService.rechercheLieu(paysId, term);
      setSuggestions(results);
      setShowSuggestions(true);
    } catch (error) {
      console.error('Erreur recherche lieu:', error);
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  }, [paysId]);

  // Debounce sur la saisie
  useEffect(() => {
    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }

    // Si un lieu est sélectionné, on ne recherche pas
    if (selectedLieu) {
      return;
    }

    debounceTimeout.current = setTimeout(() => {
      if (searchTerm.length >= 2) {
        searchLieu(searchTerm);
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 300);

    return () => {
      if (debounceTimeout.current) {
        clearTimeout(debounceTimeout.current);
      }
    };
  }, [searchTerm, selectedLieu, searchLieu]);

  const selectLieu = (lieu: LieuSuggestion | null) => {
    setSelectedLieu(lieu);
    if (lieu === null) {
      setSearchTerm('');
    } else {
      setSearchTerm(lieu.display);
    }
    setSuggestions([]);
    setShowSuggestions(false);
  };

  const clearLieu = () => {
    setSelectedLieu(null);
    setSearchTerm('');
    setSuggestions([]);
    setShowSuggestions(false);
  };

  return {
    searchTerm,
    setSearchTerm,
    suggestions,
    loading,
    showSuggestions,
    setShowSuggestions,
    selectedLieu,
    selectLieu,
    clearLieu,
  };
}