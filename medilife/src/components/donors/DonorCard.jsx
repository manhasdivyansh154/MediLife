import React, { useState } from 'react';
import { Droplet, MapPin, Calendar, Phone, Lock, Unlock, PhoneCall } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import './donors.css';

export const DonorCard = ({ donor }) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const { showInfo } = useToast();

  const handleReveal = () => {
    setIsRevealed(true);
    showInfo(`Verified contact details revealed for donor ${donor.name}. Please contact only for urgent blood donation needs.`);
  };

  return (
    <div className="donor-card glass-panel">
      <div>
        <div className="donor-card-header">
          <div className="donor-blood-badge" title={`${donor.bloodGroup} Blood Type`}>
            {donor.bloodGroup}
          </div>
          <span className={`donor-availability-badge ${donor.available ? 'available' : 'unavailable'}`}>
            <span className={`status-dot ${donor.available ? 'active' : 'warning'}`} />
            {donor.available ? 'Active Donor' : 'Resting'}
          </span>
        </div>

        <h3 className="donor-name">{donor.name}</h3>
        <p className="donor-location">
          <MapPin size={13} color="var(--accent-mint)" />
          {donor.area}, {donor.city}
        </p>

        <div className="donor-meta-box">
          <div className="donor-meta-row">
            <span style={{ color: 'var(--text-muted)' }}>Eligibility:</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{donor.eligibilityStatus}</span>
          </div>
          <div className="donor-meta-row">
            <span style={{ color: 'var(--text-muted)' }}>Last Donated:</span>
            <span style={{ color: 'var(--text-primary)' }}>{donor.lastDonatedDate}</span>
          </div>
          <div className="donor-meta-row">
            <span style={{ color: 'var(--text-muted)' }}>Total Donations:</span>
            <span style={{ color: 'var(--accent-mint)', fontWeight: 700 }}>{donor.totalDonations} Lives Helped</span>
          </div>
        </div>
      </div>

      <div className="donor-contact-section">
        {isRevealed ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
            <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {donor.phoneFull}
            </span>
            <a
              href={`tel:${donor.phoneFull}`}
              className="btn-reveal-contact"
              style={{ background: 'var(--accent-mint)', color: 'var(--text-inverse)' }}
            >
              <PhoneCall size={14} /> Call
            </a>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
            <span className="masked-phone-text">{donor.phoneMasked}</span>
            <button
              type="button"
              className="btn-reveal-contact"
              onClick={handleReveal}
              title="Reveal contact with consent"
            >
              <Lock size={13} />
              <span>Request Contact</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
