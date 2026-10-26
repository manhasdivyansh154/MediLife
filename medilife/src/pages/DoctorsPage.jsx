import React, { useState, useMemo } from 'react';
import { Search, Stethoscope, SlidersHorizontal, MapPin } from 'lucide-react';
import { mockDoctors, DOCTOR_SPECIALTIES, CITIES } from '../data/mockDoctors';
import { DoctorCard } from '../components/doctors/DoctorCard';
import { BookingModal } from '../components/doctors/BookingModal';
import { EmptyState } from '../components/common/EmptyState';
import { useDebounce } from '../hooks/useDebounce';
import '../components/doctors/doctors.css';

export const DoctorsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All Specialties');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedMode, setSelectedMode] = useState('All');
  const [sortBy, setSortBy] = useState('experience');
  const [selectedDoctorForBooking, setSelectedDoctorForBooking] = useState(null);

  const debouncedSearch = useDebounce(searchTerm, 280);

  // Filtered and sorted doctors
  const filteredDoctors = useMemo(() => {
    return mockDoctors
      .filter((doc) => {
        if (selectedSpecialty !== 'All Specialties' && doc.specialization !== selectedSpecialty) {
          return false;
        }
        if (selectedCity !== 'All Cities' && doc.city !== selectedCity) {
          return false;
        }
        if (selectedMode !== 'All' && !doc.modes.includes(selectedMode)) {
          return false;
        }
        if (debouncedSearch.trim()) {
          const query = debouncedSearch.toLowerCase();
          const matchName = doc.name.toLowerCase().includes(query);
          const matchSpecialty = doc.specialization.toLowerCase().includes(query);
          const matchHospital = doc.hospital.toLowerCase().includes(query);
          return matchName || matchSpecialty || matchHospital;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'experience') return b.experienceYears - a.experienceYears;
        if (sortBy === 'fee-low') return a.consultationFee - b.consultationFee;
        if (sortBy === 'fee-high') return b.consultationFee - a.consultationFee;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0;
      });
  }, [debouncedSearch, selectedSpecialty, selectedCity, selectedMode, sortBy]);

  return (
    <div className="page-wrapper container">
      {/* Header */}
      <div className="doctors-header-section">
        <h1 className="doctors-title">
          Connect With <span className="text-gradient-mint">Certified Medical Specialists</span>
        </h1>
        <p className="doctors-subtext">
          Browse verified clinicians across major medical branches. Check credentials, patient satisfaction ratings, consultation fees, and schedule instant multi-format appointments.
        </p>
      </div>

      {/* Filters Bar */}
      <div className="doctors-filter-panel glass-panel">
        <div className="filter-inputs-grid">
          {/* Search by name/hospital */}
          <div className="doctor-search-input-wrap">
            <Search size={18} className="doc-search-icon" />
            <input
              type="text"
              className="doctor-search-input"
              placeholder="Search clinician name or hospital..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Specialty Filter */}
          <select
            className="doctor-select-filter"
            value={selectedSpecialty}
            onChange={(e) => setSelectedSpecialty(e.target.value)}
          >
            {DOCTOR_SPECIALTIES.map((spec) => (
              <option key={spec} value={spec}>
                {spec}
              </option>
            ))}
          </select>

          {/* City Filter */}
          <select
            className="doctor-select-filter"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
          >
            {CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>

          {/* Sort By */}
          <select
            className="doctor-select-filter"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="experience">Sort: Highest Experience</option>
            <option value="rating">Sort: Highest Rated</option>
            <option value="fee-low">Fee: Low to High</option>
            <option value="fee-high">Fee: High to Low</option>
          </select>
        </div>

        {/* Mode filter pills */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Consultation Mode:</span>
          {['All', 'Video Consultation', 'In-Clinic Visit', 'Audio Call'].map((mode) => (
            <button
              key={mode}
              type="button"
              className={`category-pill ${selectedMode === mode ? 'active' : ''}`}
              onClick={() => setSelectedMode(mode)}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Count summary */}
      <div style={{ marginBottom: '1.25rem', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
        Found <strong>{filteredDoctors.length}</strong> available clinicians matching criteria
      </div>

      {/* Grid or Empty */}
      {filteredDoctors.length > 0 ? (
        <div className="doctors-grid">
          {filteredDoctors.map((doc) => (
            <DoctorCard
              key={doc.id}
              doctor={doc}
              onBook={(doctor) => setSelectedDoctorForBooking(doctor)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Stethoscope}
          title="No clinicians match this query"
          description="Try broadening your search or selecting 'All Cities' and 'All Specialties'."
          actionText="Reset Search"
          onAction={() => {
            setSearchTerm('');
            setSelectedSpecialty('All Specialties');
            setSelectedCity('All Cities');
            setSelectedMode('All');
          }}
        />
      )}

      {/* Multi-Step Booking Modal */}
      <BookingModal
        doctor={selectedDoctorForBooking}
        isOpen={!!selectedDoctorForBooking}
        onClose={() => setSelectedDoctorForBooking(null)}
      />
    </div>
  );
};
