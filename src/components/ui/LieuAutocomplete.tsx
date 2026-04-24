// src/components/ui/LieuAutocomplete.tsx
'use client';

import { useRef, useEffect } from 'react';
import { LieuSuggestion } from '@/services/reference.service';

interface LieuAutocompleteProps {
  paysId: number | null;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  suggestions: LieuSuggestion[];
  loading: boolean;
  showSuggestions: boolean;
  onShowSuggestionsChange: (show: boolean) => void;
  onSelectLieu: (lieu: LieuSuggestion | null) => void;
  selectedLieu: LieuSuggestion | null;
  placeholder?: string;
}

export function LieuAutocomplete({
  paysId,
  searchTerm,
  onSearchChange,
  suggestions,
  loading,
  showSuggestions,
  onShowSuggestionsChange,
  onSelectLieu,
  selectedLieu,
  placeholder = "Rechercher une ville ou un quartier...",
}: LieuAutocompleteProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // Fermer les suggestions en cliquant ailleurs
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        onShowSuggestionsChange(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onShowSuggestionsChange]);

  const handleSelect = (lieu: LieuSuggestion) => {
    onSelectLieu(lieu);
    onShowSuggestionsChange(false);
    inputRef.current?.blur();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearchChange(e.target.value);
    if (selectedLieu) {
      onSelectLieu(null);
    }
  };

  const isDisabled = !paysId;

  const clearSearch = () => {
    onSearchChange('');
    onSelectLieu(null);
  };

  return (
    <div className="relative">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <input
          ref={inputRef}
          type="text"
          value={searchTerm}
          onChange={handleInputChange}
          onFocus={() => {
            if (suggestions.length > 0 && !selectedLieu) {
              onShowSuggestionsChange(true);
            }
          }}
          disabled={isDisabled}
          placeholder={isDisabled ? "Sélectionnez d'abord un pays" : placeholder}
          className={`w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition outline-none ${
            isDisabled ? 'bg-gray-100 cursor-not-allowed' : ''
          }`}
        />
        {searchTerm && !selectedLieu && (
          <button
            onClick={clearSearch}
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
            type="button"
          >
            <svg className="w-5 h-5 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
        {loading && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <div className="w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>

      {/* Suggestions dropdown */}
      {showSuggestions && suggestions.length > 0 && !selectedLieu && (
        <div
          ref={suggestionsRef}
          className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg max-h-64 overflow-y-auto"
        >
          {suggestions.map((suggestion) => (
            <button
              key={`${suggestion.type}-${suggestion.id}`}
              onClick={() => handleSelect(suggestion)}
              className="w-full text-left px-4 py-3 hover:bg-amber-50 transition border-b border-gray-100 last:border-none"
              type="button"
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">{suggestion.type === 'ville' ? '🏙️' : '🏘️'}</span>
                <div>
                  <p className="font-medium text-gray-900">{suggestion.nom}</p>
                  <p className="text-xs text-gray-500">{suggestion.sous_titre}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Lieu sélectionné */}
      {selectedLieu && (
        <div className="mt-2">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-50 text-amber-700 rounded-full text-sm">
            <span>{selectedLieu.type === 'ville' ? '🏙️' : '🏘️'}</span>
            <span>{selectedLieu.display}</span>
            <button
              onClick={() => {
                onSelectLieu(null);
                onSearchChange('');
              }}
              className="ml-1 text-amber-500 hover:text-amber-700"
              type="button"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Message si aucun résultat */}
      {showSuggestions && suggestions.length === 0 && searchTerm.length >= 2 && !loading && !selectedLieu && (
        <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg p-4 text-center">
          <p className="text-gray-500 text-sm">Aucun résultat pour &quot;{searchTerm}&quot;</p>
          <p className="text-xs text-gray-400 mt-1">Essayez un autre nom de ville ou quartier</p>
        </div>
      )}
    </div>
  );
}