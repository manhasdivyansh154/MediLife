import React, { useState } from 'react';
import { X, CheckCircle2, FlaskConical, Home, Building, Calendar, Clock } from 'lucide-react';
import { TextInput } from '../common/Forms/TextInput';
import { SelectInput } from '../common/Forms/SelectInput';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import confetti from 'canvas-confetti';
import './diagnostics.css';

export const LabBookingModal = ({ lab, initialTest, isOpen, onClose }) => {
  const { user } = useAuth();
  const { showSuccess, showError } = useToast();

  const [testName, setTestName] = useState(initialTest?.name || lab?.featuredPackage || 'Executive Master Health Checkup');
  const [collectionType, setCollectionType] = useState('Home Sample Collection');
  const [patientName, setPatientName] = useState(user?.name || 'Aryan Sharma');
  const [patientPhone, setPatientPhone] = useState(user?.phone || '+91 98201 44581');
  const [pickupAddress, setPickupAddress] = useState(user?.city ? `Flat 402, Green Heights, ${user.city}` : 'Bandra West, Mumbai');
  const [pickupDate, setPickupDate] = useState(new Date().toISOString().split('T')[0]);
  const [timeSlot, setTimeSlot] = useState('07:00 AM - 08:30 AM (Fasting)');
  const [isBooked, setIsBooked] = useState(false);

  if (!isOpen || !lab) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!patientName.trim()) {
      showError('Please enter patient name');
      return;
    }
    if (!patientPhone.trim()) {
      showError('Please enter phone number');
      return;
    }

    setIsBooked(true);
    showSuccess(`Diagnostic request booked with ${lab.name}!`);
    confetti({ particleCount: 50, spread: 60 });
  };

  const handleClose = () => {
    setIsBooked(false);
    onClose();
  };

  return (
    <div className="medicine-modal-backdrop" role="dialog" aria-modal="true">
      <div className="preview-modal-card glass-panel-elevated">
        <button type="button" className="modal-close-btn" onClick={handleClose}>
          <X size={20} />
        </button>

        {!isBooked ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <div style={{ background: 'var(--accent-mint-subtle)', padding: '8px', borderRadius: '50%', color: 'var(--accent-mint)' }}>
                <FlaskConical size={24} />
              </div>
              <div>
                <h2 style={{ fontSize: '1.35rem', margin: 0 }}>Schedule Diagnostic Test</h2>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                  Laboratory: <strong>{lab.name}</strong> ({lab.accreditation})
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} style={{ marginTop: '1.25rem' }}>
              <TextInput
                label="Selected Test / Package"
                value={testName}
                onChange={(e) => setTestName(e.target.value)}
                required
              />

              {/* Collection Type Selector */}
              <div className="form-field-group">
                <label className="form-label">Sample Collection Mode</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <div
                    className={`mode-radio-box ${collectionType === 'Home Sample Collection' ? 'selected' : ''}`}
                    onClick={() => setCollectionType('Home Sample Collection')}
                  >
                    <Home size={20} style={{ margin: '0 auto 4px', display: 'block' }} />
                    <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>Home Sample Pickup</span>
                  </div>
                  <div
                    className={`mode-radio-box ${collectionType === 'Center Visit' ? 'selected' : ''}`}
                    onClick={() => setCollectionType('Center Visit')}
                  >
                    <Building size={20} style={{ margin: '0 auto 4px', display: 'block' }} />
                    <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>Center Walk-In</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <TextInput
                  label="Patient Name"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  required
                />
                <TextInput
                  label="Contact Phone"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  required
                />
              </div>

              {collectionType === 'Home Sample Collection' && (
                <TextInput
                  label="Pickup Address"
                  value={pickupAddress}
                  onChange={(e) => setPickupAddress(e.target.value)}
                  placeholder="Apartment, Street, Landmark"
                  required
                />
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <TextInput
                  label="Preferred Date"
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  required
                />
                <SelectInput
                  label="Preferred Slot"
                  options={[
                    '06:30 AM - 08:00 AM (Fasting)',
                    '08:00 AM - 09:30 AM (Fasting)',
                    '10:00 AM - 12:00 PM',
                    '02:00 PM - 04:00 PM'
                  ]}
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '1.5rem' }}>
                <button type="button" className="btn-secondary" onClick={handleClose}>
                  Cancel
                </button>
                <button type="submit" className="btn-book-lab">
                  Confirm Diagnostic Request
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="booking-success-box">
            <CheckCircle2 size={54} color="var(--accent-mint)" style={{ margin: '0 auto 12px' }} />
            <h2 style={{ fontSize: '1.45rem', color: 'var(--text-primary)' }}>Diagnostic Booking Confirmed!</h2>
            <div className="booking-ref-badge">
              Booking Ref: LAB-{Math.floor(10000 + Math.random() * 90000)}
            </div>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', maxWidth: 440, margin: '0 auto 1.5rem' }}>
              Your test request for <strong>{testName}</strong> with {lab.name} has been scheduled for {pickupDate} ({timeSlot}). Phlebotomist will bring sealed sterile collection kits.
            </p>
            <button type="button" className="btn-book-lab" style={{ margin: '0 auto' }} onClick={handleClose}>
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
