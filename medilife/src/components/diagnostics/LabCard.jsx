import React from 'react';
import { Building, MapPin, CheckCircle2, Clock, Calendar, Star, Home } from 'lucide-react';
import './diagnostics.css';

export const LabCard = ({ lab, onBook }) => {
  return (
    <div className="lab-card glass-panel">
      <div>
        <div className="lab-card-header">
          <div>
            <h3 className="lab-name">{lab.name}</h3>
            <span className="lab-accreditation">
              <CheckCircle2 size={13} /> {lab.accreditation}
            </span>
          </div>
          <span className="stat-data rating" style={{ fontSize: '0.85rem' }}>
            <Star size={13} fill="#FFC857" stroke="none" /> {lab.rating}
          </span>
        </div>

        <p className="lab-location">
          <MapPin size={13} color="var(--accent-mint)" />
          {lab.address}, {lab.city}
        </p>

        <div className="lab-package-box">
          <span className="package-title">Featured Health Package</span>
          <h4 className="package-name">{lab.featuredPackage}</h4>
          <span className="package-price">₹{lab.packagePrice}</span>
          {lab.homeCollection && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '0.72rem', color: 'var(--accent-mint)', marginLeft: 10 }}>
              <Home size={12} /> Free Home Pickup
            </span>
          )}
        </div>

        <div className="lab-tests-chips">
          {lab.testCatalog.slice(0, 3).map((test, idx) => (
            <span key={idx} className="test-chip">
              {test}
            </span>
          ))}
          {lab.testCatalog.length > 3 && (
            <span className="test-chip">+{lab.testCatalog.length - 3} more tests</span>
          )}
        </div>
      </div>

      <div className="lab-card-footer">
        <span className="lab-hours">
          <Clock size={12} style={{ display: 'inline', marginRight: 4 }} />
          {lab.openingHours}
        </span>

        <button type="button" className="btn-book-lab" onClick={() => onBook(lab)}>
          <Calendar size={14} />
          <span>Book Test / Pickup</span>
        </button>
      </div>
    </div>
  );
};
