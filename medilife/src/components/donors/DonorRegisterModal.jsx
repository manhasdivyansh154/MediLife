import React, { useState } from 'react';
import { X, Droplet, Heart, ShieldCheck } from 'lucide-react';
import { BLOOD_GROUPS } from '../../data/mockDonors';
import { CITIES } from '../../data/mockDoctors';
import { TextInput } from '../common/Forms/TextInput';
import { SelectInput } from '../common/Forms/SelectInput';
import { validatePhone } from '../../utils/validation';
import { useToast } from '../../context/ToastContext';
import confetti from 'canvas-confetti';
import './donors.css';

export const DonorRegisterModal = ({ isOpen, onClose, onRegister }) => {
  const [name, setName] = useState('');
  const [city, setCity] = useState('Mumbai');
  const [area, setArea] = useState('');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [phone, setPhone] = useState('');
  const [lastDonationDate, setLastDonationDate] = useState('');
  const [consent, setConsent] = useState(false);
  const [phoneError, setPhoneError] = useState(null);

  const { showSuccess, showError } = useToast();

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      showError('Please enter your full name');
      return;
    }
    const pErr = validatePhone(phone);
    if (pErr) {
      setPhoneError(pErr);
      return;
    }
    if (!consent) {
      showError('You must provide consent to be contacted for emergency blood donation');
      return;
    }

    const masked = phone.length >= 10
      ? `${phone.substring(0, 7)}XXXX${phone.substring(phone.length - 1)}`
      : phone;

    const newDonor = {
      id: `don-${Date.now()}`,
      name,
      bloodGroup,
      city,
      area: area || 'Central Zone',
      phoneMasked: masked,
      phoneFull: phone,
      available: true,
      lastDonatedDate: lastDonationDate || 'First time donor',
      totalDonations: 1,
      eligibilityStatus: 'Eligible to Donate'
    };

    onRegister(newDonor);
    showSuccess('Thank you for registering as a volunteer blood donor!');
    confetti({ particleCount: 60, spread: 60 });
    onClose();
  };

  return (
    <div className="medicine-modal-backdrop" role="dialog" aria-modal="true">
      <div className="preview-modal-card glass-panel-elevated">
        <button type="button" className="modal-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <div style={{ background: 'var(--accent-emergency-subtle)', border: '1px solid var(--border-emergency)', padding: '8px', borderRadius: '50%', color: 'var(--accent-emergency)' }}>
            <Droplet size={24} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.35rem', margin: 0 }}>Register as Volunteer Blood Donor</h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>Join MedLife's emergency community response network</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ marginTop: '1.25rem' }}>
          <TextInput
            label="Full Name"
            placeholder="e.g. Rahul Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <SelectInput
              label="Blood Group"
              options={BLOOD_GROUPS.filter((g) => g !== 'All')}
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value)}
              required
            />

            <SelectInput
              label="City"
              options={CITIES.filter((c) => c !== 'All Cities')}
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
            />
          </div>

          <TextInput
            label="Area / Neighborhood"
            placeholder="e.g. Andheri East, Indiranagar, Rohini"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            required
          />

          <TextInput
            label="Contact Mobile Number"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setPhoneError(null);
            }}
            error={phoneError}
            hint="Your number is masked until a patient or hospital explicitly requests urgent contact."
            required
          />

          <TextInput
            label="Last Donation Date (Optional)"
            type="date"
            value={lastDonationDate}
            onChange={(e) => setLastDonationDate(e.target.value)}
          />

          {/* Consent Checkbox */}
          <div style={{ marginTop: '1rem', background: 'var(--bg-card)', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <label style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', cursor: 'pointer', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                style={{ accentColor: 'var(--accent-mint)', marginTop: '2px' }}
              />
              <span>
                I voluntary consent to list my blood group and approximate locality in the MedLife community directory, and grant permission to be reached during certified emergency blood requests.
              </span>
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '1.5rem' }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-register-donor">
              Register Volunteer Donor
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
