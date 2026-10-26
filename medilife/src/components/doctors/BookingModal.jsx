import React, { useState } from 'react';
import { X, CheckCircle2, Calendar, Clock, Video, Building, PhoneCall, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAppointments } from '../../context/AppointmentContext';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import { TextInput } from '../common/Forms/TextInput';
import confetti from 'canvas-confetti';
import './doctors.css';

export const BookingModal = ({ doctor, isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [consultationMode, setConsultationMode] = useState('Video Consultation');
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [symptoms, setSymptoms] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(null);

  const { bookAppointment } = useAppointments();
  const { user } = useAuth();
  const { showSuccess, showError } = useToast();

  const [patientName, setPatientName] = useState(user?.name || 'Aryan Sharma');
  const [patientPhone, setPatientPhone] = useState(user?.phone || '+91 98201 44581');
  const [patientEmail, setPatientEmail] = useState(user?.email || 'patient@medlife.demo');

  if (!isOpen || !doctor) return null;

  const handleNext = () => {
    if (currentStep === 1 && !consultationMode) {
      showError('Please select a consultation mode');
      return;
    }
    if (currentStep === 2 && !selectedSlot) {
      showError('Please choose an available appointment slot');
      return;
    }
    if (currentStep === 3) {
      if (!patientName.trim()) {
        showError('Please provide patient name');
        return;
      }
      if (!patientPhone.trim()) {
        showError('Please provide contact phone');
        return;
      }
    }
    setCurrentStep((prev) => prev + 1);
  };

  const handleConfirmBooking = () => {
    const bookingPayload = {
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorSpecialty: doctor.specialization,
      doctorAvatar: doctor.avatarUrl,
      hospital: doctor.hospital,
      date: selectedSlot.date === 'Tomorrow' ? '2024-10-27' : '2024-10-28',
      time: selectedSlot.time,
      mode: consultationMode,
      fee: doctor.consultationFee,
      patientName,
      patientPhone,
      patientEmail,
      symptoms: symptoms || 'General follow-up routine'
    };

    const result = bookAppointment(bookingPayload);
    if (result.success) {
      setBookingConfirmed(result.appointment);
      setCurrentStep(5);
      showSuccess(`Appointment confirmed with ${doctor.name}!`);
      confetti({ particleCount: 70, spread: 70 });
    } else {
      showError(result.error);
    }
  };

  const resetAndClose = () => {
    setCurrentStep(1);
    setSelectedSlot(null);
    setBookingConfirmed(null);
    onClose();
  };

  return (
    <div className="medicine-modal-backdrop" role="dialog" aria-modal="true">
      <div className="booking-modal-card glass-panel-elevated">
        <button type="button" className="modal-close-btn" onClick={resetAndClose}>
          <X size={20} />
        </button>

        {/* Step Progress */}
        <div className="booking-step-progress">
          {[
            { num: 1, label: 'Mode' },
            { num: 2, label: 'Slot' },
            { num: 3, label: 'Patient' },
            { num: 4, label: 'Review' }
          ].map((s) => (
            <div key={s.num} className="step-indicator-item">
              <div
                className={`step-circle ${
                  currentStep === s.num ? 'active' : currentStep > s.num ? 'done' : ''
                }`}
              >
                {currentStep > s.num ? <CheckCircle2 size={16} /> : s.num}
              </div>
              <span className={`step-label ${currentStep === s.num ? 'active' : ''}`}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Doctor Summary Header */}
        <div className="booking-doctor-summary-box">
          <img src={doctor.avatarUrl} alt={doctor.name} className="doctor-avatar" style={{ width: 48, height: 48 }} />
          <div>
            <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', margin: 0 }}>{doctor.name}</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--accent-mint)', margin: 0 }}>
              {doctor.specialization} • Fee: ₹{doctor.consultationFee}
            </p>
          </div>
        </div>

        {/* STEP 1: Consultation Mode */}
        {currentStep === 1 && (
          <div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>Select Consultation Format</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Choose how you would prefer to consult with {doctor.name}.
            </p>
            <div className="consultation-mode-cards">
              {[
                { title: 'Video Consultation', icon: Video, desc: 'Encrypted HD Video call via MedLife Telehealth' },
                { title: 'In-Clinic Visit', icon: Building, desc: 'Visit at the hospital / clinic address' },
                { title: 'Audio Call', icon: PhoneCall, desc: 'Quick follow-up telephonic consultation' }
              ].map((m) => (
                <div
                  key={m.title}
                  className={`mode-radio-box ${consultationMode === m.title ? 'selected' : ''}`}
                  onClick={() => setConsultationMode(m.title)}
                >
                  <m.icon size={24} style={{ margin: '0 auto 8px', display: 'block' }} />
                  <h5 style={{ fontSize: '0.9rem', marginBottom: '4px' }}>{m.title}</h5>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Date & Available Slot */}
        {currentStep === 2 && (
          <div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>Select an Available Time Slot</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Live appointment calendar synced with clinician scheduling:
            </p>
            <div className="slots-grid">
              {doctor.availableSlots.map((slot) => (
                <div
                  key={slot.id}
                  className={`slot-radio-btn ${
                    slot.isBooked ? 'booked' : selectedSlot?.id === slot.id ? 'selected' : ''
                  }`}
                  onClick={() => !slot.isBooked && setSelectedSlot(slot)}
                >
                  <div className="slot-date">{slot.date}</div>
                  <div className="slot-time">{slot.time}</div>
                  {slot.isBooked && <span style={{ fontSize: '0.65rem', color: 'var(--accent-emergency)' }}>Reserved</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: Patient Information */}
        {currentStep === 3 && (
          <div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>Patient Details</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Provide the details of the person attending the consultation:
            </p>
            <TextInput
              label="Full Name of Patient"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              required
            />
            <TextInput
              label="Contact Phone Number"
              value={patientPhone}
              onChange={(e) => setPatientPhone(e.target.value)}
              required
            />
            <TextInput
              label="Email Address (for appointment confirmation)"
              value={patientEmail}
              onChange={(e) => setPatientEmail(e.target.value)}
              required
            />
            <div className="form-field-group">
              <label className="form-label">Chief Medical Concern or Symptoms</label>
              <textarea
                className="form-control-textarea"
                rows={3}
                placeholder="Briefly describe what you'd like to discuss (e.g. chest tightness, medication refill, skin rash)..."
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
              />
            </div>
          </div>
        )}

        {/* STEP 4: Review and Confirm */}
        {currentStep === 4 && (
          <div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>Review & Confirm Booking</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Verify appointment specifications before final scheduling:
            </p>
            <div style={{ background: 'var(--bg-card)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', lineHeight: 1.8, fontSize: '0.88rem' }}>
              <div><strong>Doctor:</strong> {doctor.name} ({doctor.specialization})</div>
              <div><strong>Mode:</strong> {consultationMode}</div>
              <div><strong>Date & Time:</strong> {selectedSlot?.date} at {selectedSlot?.time}</div>
              <div><strong>Patient:</strong> {patientName} ({patientPhone})</div>
              <div><strong>Consultation Fee:</strong> ₹{doctor.consultationFee} <span style={{ fontSize: '0.75rem', color: 'var(--accent-mint)' }}>(Payable at clinic or demo wallet)</span></div>
            </div>
          </div>
        )}

        {/* STEP 5: Success Confirmation */}
        {currentStep === 5 && bookingConfirmed && (
          <div className="booking-success-box">
            <CheckCircle2 size={54} color="var(--accent-mint)" style={{ margin: '0 auto 12px' }} />
            <h2 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>Appointment Successfully Booked!</h2>
            <div className="booking-ref-badge">
              Booking Ref: {bookingConfirmed.id}
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', maxWidth: 440, margin: '0 auto 1.5rem' }}>
              Your appointment with {doctor.name} for {bookingConfirmed.time} ({bookingConfirmed.date}) has been registered in your Patient Dashboard.
            </p>
            <button
              type="button"
              className="btn-book-doctor"
              style={{ margin: '0 auto' }}
              onClick={resetAndClose}
            >
              Done & View In Dashboard
            </button>
          </div>
        )}

        {/* Step Navigation Buttons */}
        {currentStep < 5 && (
          <div className="modal-nav-buttons">
            {currentStep > 1 ? (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setCurrentStep((prev) => prev - 1)}
              >
                <ArrowLeft size={16} /> Back
              </button>
            ) : <div />}

            {currentStep < 4 ? (
              <button type="button" className="btn-book-doctor" onClick={handleNext}>
                Next Step <ArrowRight size={16} />
              </button>
            ) : (
              <button type="button" className="btn-book-doctor" onClick={handleConfirmBooking}>
                Confirm & Schedule <CheckCircle2 size={16} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
