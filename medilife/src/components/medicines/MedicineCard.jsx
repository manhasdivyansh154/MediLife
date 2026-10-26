import React from 'react';
import { Star, ArrowRight, ShieldCheck } from 'lucide-react';
import './medicines.css';

export const MedicineCard = ({ medicine, onSelect, onToggleFavorite, isFavorite }) => {
  return (
    <div className="medicine-card glass-panel">
      <div>
        <div className="medicine-card-top">
          <span className="medicine-category-tag">{medicine.category}</span>
          <button
            type="button"
            className={`fav-star-btn ${isFavorite ? 'is-fav' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(medicine.id);
            }}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Star size={18} fill={isFavorite ? '#FFC857' : 'none'} />
          </button>
        </div>

        <h3 className="medicine-card-title">{medicine.name}</h3>
        <p className="medicine-generic-name">{medicine.genericName}</p>
        <p className="medicine-brands-line">
          <strong>Brands:</strong> {medicine.brandName}
        </p>

        <p className="medicine-purpose-excerpt">{medicine.purpose}</p>

        <div className="medicine-dosage-tags">
          {medicine.dosageForms.slice(0, 3).map((form, idx) => (
            <span key={idx} className="dosage-badge">
              {form}
            </span>
          ))}
          {medicine.dosageForms.length > 3 && (
            <span className="dosage-badge">+{medicine.dosageForms.length - 3} more</span>
          )}
        </div>
      </div>

      <button
        type="button"
        className="btn-view-details"
        onClick={() => onSelect(medicine)}
      >
        <span>View Full Monograph</span>
        <ArrowRight size={15} />
      </button>
    </div>
  );
};
