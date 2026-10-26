import React from 'react';
import { X, ShieldAlert, AlertTriangle, Pill, Thermometer, ShieldCheck } from 'lucide-react';
import './medicines.css';

export const MedicineDetailModal = ({ medicine, isOpen, onClose }) => {
  if (!isOpen || !medicine) return null;

  return (
    <div className="medicine-modal-backdrop" role="dialog" aria-modal="true">
      <div className="medicine-modal-card glass-panel-elevated">
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="modal-header-meta">
          <span className="medicine-category-tag">{medicine.category}</span>
          <h2 className="modal-med-title">{medicine.name}</h2>
          <p className="modal-med-generic">
            Active Composition: <strong>{medicine.genericName}</strong>
          </p>
          <p className="modal-brands-badge">
            Common Commercial Brands: <strong>{medicine.brandName}</strong>
          </p>
        </div>

        <div className="modal-sections-grid">
          {/* Clinical Purpose */}
          <div className="monograph-section">
            <h4 className="monograph-heading">Clinical Purpose & Indications</h4>
            <p className="monograph-content">{medicine.purpose}</p>
          </div>

          {/* Dosage Forms */}
          <div className="monograph-section">
            <h4 className="monograph-heading">Common Formulations & Strengths</h4>
            <ul className="monograph-content bullet-list">
              {medicine.dosageForms.map((d, i) => (
                <li key={i}>{d}</li>
              ))}
            </ul>
          </div>

          {/* Precautions */}
          <div className="monograph-section">
            <h4 className="monograph-heading warning-heading">Precautions & Guidelines</h4>
            <p className="monograph-content">{medicine.precautions}</p>
          </div>

          {/* Side Effects */}
          <div className="monograph-section">
            <h4 className="monograph-heading warning-heading">Reported Side Effects</h4>
            <ul className="monograph-content bullet-list">
              {medicine.sideEffects.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>

          {/* Contraindications */}
          <div className="monograph-section">
            <h4 className="monograph-heading danger-heading">Contraindications</h4>
            <p className="monograph-content">{medicine.contraindications}</p>
          </div>

          {/* Storage */}
          <div className="monograph-section">
            <h4 className="monograph-heading">Recommended Storage</h4>
            <p className="monograph-content">{medicine.storage}</p>
          </div>

          {/* Mandatory Disclaimer */}
          <div className="educational-disclaimer-banner" style={{ margin: '8px 0 0' }}>
            <AlertTriangle size={18} className="disclaimer-icon" />
            <p className="disclaimer-text">
              <strong>Medical Disclaimer:</strong> This monograph is presented exclusively for educational reference and academic demonstration. Do not self-medicate or alter dosage without a direct consultation from a licensed medical professional.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
