import React, { useState, useMemo } from 'react';
import { Search, X, Star, AlertTriangle, Pill, Filter, SlidersHorizontal } from 'lucide-react';
import { mockMedicines, MEDICINE_CATEGORIES } from '../data/mockMedicines';
import { MedicineCard } from '../components/medicines/MedicineCard';
import { MedicineDetailModal } from '../components/medicines/MedicineDetailModal';
import { useDebounce } from '../hooks/useDebounce';
import { EmptyState } from '../components/common/EmptyState';
import { useToast } from '../context/ToastContext';
import '../components/medicines/medicines.css';

export const MedicinesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [favoritesList, setFavoritesList] = useState(['med-01', 'med-03', 'med-09', 'med-17']);
  const [selectedMedicine, setSelectedMedicine] = useState(null);

  const { showSuccess, showInfo } = useToast();
  const debouncedSearch = useDebounce(searchTerm, 280);

  // Toggle favorite status
  const handleToggleFavorite = (id) => {
    setFavoritesList((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        showInfo('Removed medicine from saved list');
        return prev.filter((item) => item !== id);
      } else {
        showSuccess('Added medicine to saved list');
        return [...prev, id];
      }
    });
  };

  // Filter medicines based on search, category, and favorites
  const filteredMedicines = useMemo(() => {
    return mockMedicines.filter((med) => {
      // Category check
      if (selectedCategory !== 'All' && med.category !== selectedCategory) {
        return false;
      }
      // Favorites check
      if (showOnlyFavorites && !favoritesList.includes(med.id)) {
        return false;
      }
      // Search term check
      if (debouncedSearch.trim()) {
        const query = debouncedSearch.toLowerCase();
        const matchName = med.name.toLowerCase().includes(query);
        const matchGeneric = med.genericName.toLowerCase().includes(query);
        const matchBrand = med.brandName.toLowerCase().includes(query);
        const matchPurpose = med.purpose.toLowerCase().includes(query);
        return matchName || matchGeneric || matchBrand || matchPurpose;
      }
      return true;
    });
  }, [debouncedSearch, selectedCategory, showOnlyFavorites, favoritesList]);

  return (
    <div className="page-wrapper container">
      {/* Hero Header */}
      <div className="medicines-hero-section">
        <h1 className="medicines-main-title">
          Explore the <span className="text-gradient-mint">Medicine Knowledge Base</span>
        </h1>
        <p className="medicines-subtext">
          Search over 50+ thoroughly researched pharmaceutical monographs. Learn verified active ingredients, clinical indications, common dosage forms, and critical contraindications.
        </p>

        {/* Educational Disclaimer Banner */}
        <div className="educational-disclaimer-banner">
          <AlertTriangle size={20} className="disclaimer-icon" />
          <div className="disclaimer-text">
            <strong>Educational & Reference Resource:</strong> Information published here is curated for educational and academic demonstration. MedLife does not sell prescription narcotics or advocate unauthorized self-medication. Consult a clinician for personal treatment.
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="medicines-search-panel glass-panel">
        <div className="search-input-row">
          <div className="medicine-search-box">
            <Search size={18} className="search-icon-inside" />
            <input
              type="text"
              className="medicine-search-input"
              placeholder="Search by drug name (e.g. Paracetamol), generic (Metformin), or brand..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchTerm('')}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Favorites Filter */}
          <button
            type="button"
            className={`favorites-filter-toggle ${showOnlyFavorites ? 'active' : ''}`}
            onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
          >
            <Star size={16} fill={showOnlyFavorites ? '#FFC857' : 'none'} />
            <span>Saved Favorites ({favoritesList.length})</span>
          </button>
        </div>

        {/* Category Pills */}
        <div className="category-filter-scroll">
          {MEDICINE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`category-pill ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
          Showing <strong>{filteredMedicines.length}</strong> of {mockMedicines.length} verified medications
        </p>
      </div>

      {/* Grid or Empty State */}
      {filteredMedicines.length > 0 ? (
        <div className="medicines-grid">
          {filteredMedicines.map((med) => (
            <MedicineCard
              key={med.id}
              medicine={med}
              isFavorite={favoritesList.includes(med.id)}
              onToggleFavorite={handleToggleFavorite}
              onSelect={(medicine) => setSelectedMedicine(medicine)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Pill}
          title="No matching medications found"
          description={`We couldn't find any medications matching "${debouncedSearch}". Try searching by common brand name, symptom, or clearing active filters.`}
          actionText="Reset All Filters"
          onAction={() => {
            setSearchTerm('');
            setSelectedCategory('All');
            setShowOnlyFavorites(false);
          }}
        />
      )}

      {/* Detail Modal */}
      <MedicineDetailModal
        medicine={selectedMedicine}
        isOpen={!!selectedMedicine}
        onClose={() => setSelectedMedicine(null)}
      />
    </div>
  );
};
