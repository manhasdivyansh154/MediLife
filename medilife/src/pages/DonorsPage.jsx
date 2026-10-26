import React, { useState, useMemo } from 'react';
import { Droplet, Heart, Plus, Search, AlertTriangle, ShieldCheck, MapPin } from 'lucide-react';
import { mockDonors, BLOOD_GROUPS } from '../data/mockDonors';
import { CITIES } from '../data/mockDoctors';
import { DonorCard } from '../components/donors/DonorCard';
import { DonorRegisterModal } from '../components/donors/DonorRegisterModal';
import { EmptyState } from '../components/common/EmptyState';
import { useLocalStorage } from '../hooks/useLocalStorage';
import '../components/donors/donors.css';

export const DonorsPage = () => {
  const [donorsList, setDonorsList] = useLocalStorage('medlife_donors', mockDonors);
  const [selectedGroup, setSelectedGroup] = useState('All');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [searchArea, setSearchArea] = useState('');
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  const filteredDonors = useMemo(() => {
    return donorsList.filter((d) => {
      if (selectedGroup !== 'All' && d.bloodGroup !== selectedGroup) {
        return false;
      }
      if (selectedCity !== 'All Cities' && d.city !== selectedCity) {
        return false;
      }
      if (onlyAvailable && !d.available) {
        return false;
      }
      if (searchArea.trim()) {
        const query = searchArea.toLowerCase();
        return (
          d.name.toLowerCase().includes(query) ||
          d.area.toLowerCase().includes(query) ||
          d.city.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [donorsList, selectedGroup, selectedCity, onlyAvailable, searchArea]);

  const handleRegisterDonor = (newDonor) => {
    setDonorsList((prev) => [newDonor, ...prev]);
  };

  return (
    <div className="page-wrapper container">
      {/* Header */}
      <div className="donors-hero-section">
        <h1 className="donors-title">
          City-Wise <span className="text-gradient-mint">Blood Donor Network</span>
        </h1>
        <p className="donors-subtext">
          Connecting critical transfusion needs with verified volunteer donors across 8 major Indian cities. Search by blood group, locality, and real-time eligibility.
        </p>

        {/* Medical disclaimer as per requirement #12 */}
        <div className="educational-disclaimer-banner" style={{ margin: '1.5rem auto 0' }}>
          <AlertTriangle size={18} className="disclaimer-icon" />
          <p className="disclaimer-text">
            <strong>Critical Transfusion Notice:</strong> MedLife connects volunteer donors for emergency communication. This platform is not a licensed blood bank. Compatibility testing, infectious disease screening, and cross-matching MUST be carried out in an authorized pathology laboratory or hospital blood bank before transfusion.
          </p>
        </div>
      </div>

      {/* Top Action Bar */}
      <div className="donors-actions-bar">
        {/* Blood Group Pills */}
        <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '4px' }}>
          {BLOOD_GROUPS.map((grp) => (
            <button
              key={grp}
              type="button"
              className={`category-pill ${selectedGroup === grp ? 'active' : ''}`}
              onClick={() => setSelectedGroup(grp)}
            >
              {grp === 'All' ? 'All Blood Groups' : grp}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="btn-register-donor"
          onClick={() => setIsRegisterOpen(true)}
        >
          <Heart size={16} />
          <span>Register as Donor</span>
        </button>
      </div>

      {/* Filter Row */}
      <div className="doctors-filter-panel glass-panel" style={{ marginBottom: '2rem' }}>
        <div className="filter-inputs-grid" style={{ gridTemplateColumns: '2fr 1.5fr 1fr' }}>
          <div className="doctor-search-input-wrap">
            <Search size={18} className="doc-search-icon" />
            <input
              type="text"
              className="doctor-search-input"
              placeholder="Search by neighborhood, area, or donor name..."
              value={searchArea}
              onChange={(e) => setSearchArea(e.target.value)}
            />
          </div>

          <select
            className="doctor-select-filter"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
          >
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              userSelect: 'none'
            }}
          >
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
              style={{ accentColor: 'var(--accent-mint)', width: 16, height: 16 }}
            />
            <span>Active & Eligible Only</span>
          </label>
        </div>
      </div>

      {/* Results Count */}
      <div style={{ marginBottom: '1.25rem', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
        Found <strong>{filteredDonors.length}</strong> volunteer donors in network
      </div>

      {/* Grid or Empty */}
      {filteredDonors.length > 0 ? (
        <div className="donors-grid">
          {filteredDonors.map((donor) => (
            <DonorCard key={donor.id} donor={donor} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Droplet}
          title="No donors found in this selection"
          description="Try selecting 'All Cities' or clearing the active blood group filter."
          actionText="Reset Filters"
          onAction={() => {
            setSelectedGroup('All');
            setSelectedCity('All Cities');
            setOnlyAvailable(false);
            setSearchArea('');
          }}
        />
      )}

      {/* Register Modal */}
      <DonorRegisterModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onRegister={handleRegisterDonor}
      />
    </div>
  );
};
