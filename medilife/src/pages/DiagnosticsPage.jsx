import React, { useState, useMemo } from 'react';
import { FlaskConical, Search, AlertTriangle, Building, CheckCircle2, Calendar, Filter } from 'lucide-react';
import { mockLabs, mockDiagnosticTests, DIAGNOSTIC_CATEGORIES } from '../data/mockLabs';
import { CITIES } from '../data/mockDoctors';
import { LabCard } from '../components/diagnostics/LabCard';
import { LabBookingModal } from '../components/diagnostics/LabBookingModal';
import { EmptyState } from '../components/common/EmptyState';
import '../components/diagnostics/diagnostics.css';

export const DiagnosticsPage = () => {
  const [activeTab, setActiveTab] = useState('labs'); // 'labs' or 'tests'
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLabForBooking, setSelectedLabForBooking] = useState(null);
  const [selectedTestForBooking, setSelectedTestForBooking] = useState(null);

  // Filtered labs
  const filteredLabs = useMemo(() => {
    return mockLabs.filter((lab) => {
      if (selectedCity !== 'All Cities' && lab.city !== selectedCity) {
        return false;
      }
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchName = lab.name.toLowerCase().includes(query);
        const matchPackage = lab.featuredPackage.toLowerCase().includes(query);
        return matchName || matchPackage;
      }
      return true;
    });
  }, [selectedCity, searchTerm]);

  // Filtered test catalog
  const filteredTests = useMemo(() => {
    return mockDiagnosticTests.filter((test) => {
      if (selectedCategory !== 'All Categories' && test.category !== selectedCategory) {
        return false;
      }
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchName = test.name.toLowerCase().includes(query);
        const matchDesc = test.description.toLowerCase().includes(query);
        return matchName || matchDesc;
      }
      return true;
    });
  }, [selectedCategory, searchTerm]);

  const handleBookFromTest = (test) => {
    // Pick the first lab in the matching city or Metropolis
    const lab = mockLabs[0];
    setSelectedTestForBooking(test);
    setSelectedLabForBooking(lab);
  };

  return (
    <div className="page-wrapper container">
      {/* Header */}
      <div className="diagnostics-hero-section">
        <h1 className="diagnostics-title">
          Pathology & <span className="text-gradient-mint">Diagnostic Laboratories</span>
        </h1>
        <p className="diagnostics-subtext">
          Schedule preventive blood screenings, complete metabolic panels, and pathology investigations with NABL & CAP accredited diagnostic partners. Free home sample collection available.
        </p>

        {/* Disclaimer */}
        <div className="educational-disclaimer-banner" style={{ margin: '1.5rem auto 0' }}>
          <AlertTriangle size={18} className="disclaimer-icon" />
          <p className="disclaimer-text">
            <strong>Diagnostic Reporting Disclaimer:</strong> Listed laboratory rates and turnaround periods are demonstrative. Clinical sample evaluation requires sterile laboratory protocols. Never make medical decisions solely on automated numbers without an authorized clinical doctor's evaluation.
          </p>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="diagnostics-tabs-bar">
        <button
          type="button"
          className={`tab-nav-btn ${activeTab === 'labs' ? 'active' : ''}`}
          onClick={() => setActiveTab('labs')}
        >
          Accredited Reference Labs ({mockLabs.length})
        </button>
        <button
          type="button"
          className={`tab-nav-btn ${activeTab === 'tests' ? 'active' : ''}`}
          onClick={() => setActiveTab('tests')}
        >
          Diagnostic Tests & Price Comparison ({mockDiagnosticTests.length})
        </button>
      </div>

      {/* Filters */}
      <div className="doctors-filter-panel glass-panel" style={{ marginBottom: '2rem' }}>
        <div className="filter-inputs-grid" style={{ gridTemplateColumns: activeTab === 'labs' ? '2fr 1fr' : '2fr 1.5fr' }}>
          <div className="doctor-search-input-wrap">
            <Search size={18} className="doc-search-icon" />
            <input
              type="text"
              className="doctor-search-input"
              placeholder={activeTab === 'labs' ? "Search diagnostic lab centers or packages..." : "Search tests (e.g. CBC, HbA1c, Thyroid, Lipid)..."}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {activeTab === 'labs' ? (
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
          ) : (
            <select
              className="doctor-select-filter"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {DIAGNOSTIC_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Content Tabs */}
      {activeTab === 'labs' ? (
        filteredLabs.length > 0 ? (
          <div className="labs-grid">
            {filteredLabs.map((lab) => (
              <LabCard
                key={lab.id}
                lab={lab}
                onBook={(targetLab) => {
                  setSelectedTestForBooking(null);
                  setSelectedLabForBooking(targetLab);
                }}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={FlaskConical}
            title="No diagnostic laboratories found in this city"
            description="Try switching your city selection to 'All Cities' to view all national reference networks."
            actionText="Show All Cities"
            onAction={() => setSelectedCity('All Cities')}
          />
        )
      ) : (
        filteredTests.length > 0 ? (
          <div className="tests-catalog-grid">
            {filteredTests.map((test) => (
              <div key={test.id} className="test-catalog-card glass-panel">
                <div>
                  <span className="test-cat-badge">{test.category}</span>
                  <h3 className="test-cat-title">{test.name}</h3>
                  <p className="test-cat-desc">{test.description}</p>

                  <div className="test-meta-list">
                    <div><strong>Preparation:</strong> {test.fastingRequired}</div>
                    <div><strong>Turnaround:</strong> {test.reportTurnaround}</div>
                    <div><strong>Specimen:</strong> {test.sampleType}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle)', paddingTop: '10px' }}>
                  <span className="test-price-tag">{test.typicalPriceRange}</span>
                  <button
                    type="button"
                    className="btn-book-lab"
                    style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                    onClick={() => handleBookFromTest(test)}
                  >
                    Schedule Test
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={FlaskConical}
            title="No diagnostic test packages matched"
            description="Try clearing search query or choosing 'All Categories'."
            actionText="Reset Filter"
            onAction={() => {
              setSearchTerm('');
              setSelectedCategory('All Categories');
            }}
          />
        )
      )}

      {/* Booking Modal */}
      <LabBookingModal
        lab={selectedLabForBooking}
        initialTest={selectedTestForBooking}
        isOpen={!!selectedLabForBooking}
        onClose={() => {
          setSelectedLabForBooking(null);
          setSelectedTestForBooking(null);
        }}
      />
    </div>
  );
};
