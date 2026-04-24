// src/components/ui/FiltrePanel.tsx
'use client';

import { useState, useEffect } from 'react';
import { Drawer } from './Drawer';
import { LieuAutocomplete } from './LieuAutocomplete';
import { useLieuAutocomplete } from '@/hooks/useLieuAutocomplete';
import { useFiltrePanel } from '@/hooks/useFiltrePanel';
import { ReferenceService, Pays, TypeAnnonce, CategorieAnnonce, Caracteristique } from '@/services/reference.service';
import { LieuSuggestion } from '@/services/reference.service';

interface FiltrePanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FiltrePanel({ isOpen, onClose }: FiltrePanelProps) {
  const [paysList, setPaysList] = useState<Pays[]>([]);
  const [typesList, setTypesList] = useState<TypeAnnonce[]>([]);
  const [categoriesList, setCategoriesList] = useState<CategorieAnnonce[]>([]);
  const [caracteristiquesList, setCaracteristiquesList] = useState<Caracteristique[]>([]);
  const [loadingInit, setLoadingInit] = useState(true);
  const [showEquipements, setShowEquipements] = useState(false);

  const { filters, updateFilter, resetFilters, applyFilters } = useFiltrePanel();
  
  const {
    searchTerm,
    setSearchTerm,
    suggestions,
    loading: lieuLoading,
    showSuggestions,
    setShowSuggestions,
    selectedLieu,
    selectLieu,
    clearLieu,
  } = useLieuAutocomplete(filters.pays_id);

  // Chargement des données initiales
  useEffect(() => {
    const loadInitData = async () => {
      setLoadingInit(true);
      try {
        const [pays, types, categories, caracteristiques] = await Promise.all([
          ReferenceService.getPays(),
          ReferenceService.getTypeAnnonce(),
          ReferenceService.getCategorieAnnonce(),
          ReferenceService.getCaracteristiques(),
        ]);
        setPaysList(pays);
        setTypesList(types);
        setCategoriesList(categories);
        setCaracteristiquesList(caracteristiques);
      } catch (error) {
        console.error('Erreur chargement données:', error);
      } finally {
        setLoadingInit(false);
      }
    };
    loadInitData();
  }, []);

  // Gestion de la sélection du pays
  const handlePaysChange = (paysId: number) => {
    updateFilter('pays_id', paysId);
    updateFilter('ville_id', null);
    updateFilter('quartier_id', null);
    clearLieu();
  };

  // Gestion de la sélection du lieu
 // Dans FiltrePanel.tsx, remplacer la fonction handleSelectLieu par :

// Gestion de la sélection du lieu
const handleSelectLieu = (lieu: LieuSuggestion | null) => {
  if (!lieu) {
    selectLieu(null);
    updateFilter('ville_id', null);
    updateFilter('quartier_id', null);
    return;
  }
  selectLieu(lieu);
  if (lieu.type === 'ville') {
    updateFilter('ville_id', lieu.id);
    updateFilter('quartier_id', null);
  } else {
    updateFilter('quartier_id', lieu.id);
    updateFilter('ville_id', lieu.ville_id || null);
  }
};

  // Gestion des catégories (type de bien)
  const handleCategorieToggle = (categorieId: number) => {
    const current = filters.categories_ids;
    const newCategories = current.includes(categorieId)
      ? current.filter(id => id !== categorieId)
      : [...current, categorieId];
    updateFilter('categories_ids', newCategories);
  };

  // Gestion des caractéristiques (équipements)
  const handleCaracteristiqueToggle = (caracId: number) => {
    const current = filters.caracteristiques_ids;
    const newCaracs = current.includes(caracId)
      ? current.filter(id => id !== caracId)
      : [...current, caracId];
    updateFilter('caracteristiques_ids', newCaracs);
  };

  const handleReset = () => {
    resetFilters();
    clearLieu();
    setSearchTerm('');
  };

  if (loadingInit) {
    return (
      <Drawer isOpen={isOpen} onClose={onClose} title="Filtres avancés">
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
        </div>
      </Drawer>
    );
  }

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title="Filtres avancés">
      <div className="space-y-6">
        {/* Pays */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            🌍 Pays <span className="text-red-500">*</span>
          </label>
          <select
            value={filters.pays_id || ''}
            onChange={(e) => handlePaysChange(Number(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
          >
            <option value="">Sélectionner un pays</option>
            {paysList.map((pays) => (
              <option key={pays.id} value={pays.id}>
                {pays.nom}
              </option>
            ))}
          </select>
        </div>

        {/* Lieu (ville/quartier) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            📍 Ville ou quartier
          </label>
          <LieuAutocomplete
            paysId={filters.pays_id}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            suggestions={suggestions}
            loading={lieuLoading}
            showSuggestions={showSuggestions}
            onShowSuggestionsChange={setShowSuggestions}
            onSelectLieu={handleSelectLieu}
            selectedLieu={selectedLieu}
          />
        </div>

        {/* Prix */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            💰 Prix (FCFA)
          </label>
          <div className="flex gap-3">
            <input
              type="number"
              placeholder="Min"
              value={filters.prix_min || ''}
              onChange={(e) => updateFilter('prix_min', e.target.value ? Number(e.target.value) : null)}
              className="w-1/2 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
            />
            <input
              type="number"
              placeholder="Max"
              value={filters.prix_max || ''}
              onChange={(e) => updateFilter('prix_max', e.target.value ? Number(e.target.value) : null)}
              className="w-1/2 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none"
            />
          </div>
        </div>

        {/* Transaction */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            🏷️ Transaction
          </label>
          <div className="flex gap-3">
            {typesList.map((type) => (
              <button
                key={type.id}
                onClick={() => updateFilter('type_id', filters.type_id === type.id ? null : type.id)}
                className={`flex-1 px-4 py-2 rounded-xl font-medium transition ${
                  filters.type_id === type.id
                    ? 'bg-amber-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                type="button"
              >
                {type.libelle}
              </button>
            ))}
          </div>
        </div>

        {/* Type de bien */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            🏠 Type de bien
          </label>
          <div className="grid grid-cols-2 gap-2">
            {categoriesList.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategorieToggle(cat.id)}
                className={`px-3 py-2 rounded-xl text-sm transition ${
                  filters.categories_ids.includes(cat.id)
                    ? 'bg-amber-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                type="button"
              >
                {cat.libelle}
              </button>
            ))}
          </div>
        </div>

        {/* Équipements (collapsible) */}
        <div>
          <button
            onClick={() => setShowEquipements(!showEquipements)}
            className="flex items-center justify-between w-full text-left text-sm font-medium text-gray-700 mb-2"
            type="button"
          >
            <span>🛠️ Équipements</span>
            <svg className={`w-5 h-5 transition-transform ${showEquipements ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {showEquipements && (
            <div className="flex flex-wrap gap-2 mt-2">
              {caracteristiquesList.map((carac) => (
                <button
                  key={carac.id}
                  onClick={() => handleCaracteristiqueToggle(carac.id)}
                  className={`px-3 py-1.5 rounded-full text-xs transition ${
                    filters.caracteristiques_ids.includes(carac.id)
                      ? 'bg-amber-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  type="button"
                >
                  {carac.nom}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Boutons d'action */}
        <div className="flex gap-3 pt-4 border-t border-gray-200">
          <button
            onClick={handleReset}
            className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition"
            type="button"
          >
            Réinitialiser
          </button>
          <button
            onClick={applyFilters}
            className="flex-1 px-4 py-3 bg-amber-500 text-white rounded-xl font-medium hover:bg-amber-600 transition"
            type="button"
          >
            Appliquer
          </button>
        </div>
      </div>
    </Drawer>
  );
}