import React, { useState } from 'react';
import {
  Stethoscope,
  Calendar,
  CheckCircle2,
  Clock,
  Video,
  FilePlus,
  Building,
  User,
  LogOut,
  AlertCircle,
  FileText,
  X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useAppointments } from '../context/AppointmentContext';
import { useVault } from '../context/VaultContext';
import { useToast } from '../context/ToastContext';
import { StatCard } from '../components/common/StatCard';
import { TextInput } from '../components/common/Forms/TextInput';
import { SelectInput } from '../components/common/Forms/SelectInput';
import confetti from 'canvas-confetti';
import './DoctorDashboard.css';

export const DoctorDashboard = () => {
  const { user, logout, switchDemoAccount } = useAuth();
  const { appointments, cancelAppointment } = useAppointments();
  const { addRecord } = useVault();
  const { showSuccess, showError, showInfo } = useToast();

  const [isAvailable, setIsAvailable] = useState(true);
  const [activeTab, setActiveTab] = useState('appointments'); // 'appointments' or 'prescribe'

  // Issue Prescription Form State
  const [rxPatientName, setRxPatientName] = useState('Aryan Sharma');
  const [rxDiagnosis, setRxDiagnosis] = useState('');
  const [rxMedicines, setRxMedicines] = useState('');
  const [rxAdvice, setRxAdvice] = useState('');
  const [isPrescribing, setIsPrescribing] = useState(false);

  const doctorAppointments = appointments; // in demo, view all patient bookings

  const handleIssuePrescription = (e) => {
    e.preventDefault();
    if (!rxPatientName.trim() || !rxDiagnosis.trim() || !rxMedicines.trim()) {
      showError('Please fill in patient name, diagnosis, and medications');
      return;
    }

    const newRecord = {
      title: `Prescription: ${rxDiagnosis}`,
      category: 'Prescriptions',
      doctorOrLab: `${user?.name || 'Dr. Arvind Swaminathan'} (${user?.specialization || 'Cardiology'})`,
      recordDate: new Date().toISOString().split('T')[0],
      description: `Diagnosis: ${rxDiagnosis}. Prescribed: ${rxMedicines}. Advice: ${rxAdvice || 'Follow dosage instructions strictly.'}`,
      fileName: `Prescription_${rxPatientName.replace(/\s+/g, '_')}_${Date.now()}.pdf`,
      fileSize: '380 KB',
      fileType: 'application/pdf',
      uploadedBy: user?.name || 'Authorized Doctor'
    };

    addRecord(newRecord);
    showSuccess(`Prescription issued and uploaded directly to ${rxPatientName}'s Medical Vault!`);
    confetti({ particleCount: 50, spread: 60 });
    setRxDiagnosis('');
    setRxMedicines('');
    setRxAdvice('');
    setActiveTab('appointments');
  };

  return (
    <div className="page-wrapper container">
      {/* Header Banner */}
      <div className="doctor-portal-hero">
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Doctor Clinical Portal
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Clinical management workspace for consultations, patient charts, and electronic prescriptions.
          </p>
        </div>

        <button
          type="button"
          className="btn-secondary"
          style={{ fontSize: '0.85rem' }}
          onClick={() => switchDemoAccount('patient')}
        >
          Switch to Patient Persona
        </button>
      </div>

      {/* Doctor Meta & Availability Card */}
      <div className="doctor-profile-header-card glass-panel-elevated">
        <div className="doc-info-block">
          <img src={user?.avatarUrl} alt={user?.name} className="doc-portal-avatar" />
          <div>
            <h2 className="doc-portal-name">{user?.name}</h2>
            <p className="doc-portal-spec">{user?.specialization} • {user?.hospital || 'Hospital Network'}</p>
            <p className="doc-portal-reg">
              Council Reg: <strong>{user?.regNumber || 'MCI-48291-MH'}</strong> •{' '}
              <span style={{ color: user?.isVerified ? 'var(--accent-mint)' : 'var(--accent-warning)', fontWeight: 600 }}>
                {user?.isVerified ? 'Verified Medical Practitioner' : 'Verification Under Review'}
              </span>
            </p>
          </div>
        </div>

        <div className="availability-toggle-box">
          <span className={`status-dot ${isAvailable ? 'active' : 'warning'}`} />
          <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            {isAvailable ? 'Available for Consultations' : 'Offline / In Clinic'}
          </span>
          <button
            type="button"
            className="btn-secondary"
            style={{ fontSize: '0.75rem', padding: '4px 10px' }}
            onClick={() => {
              setIsAvailable(!isAvailable);
              showInfo(`Consultation availability set to ${!isAvailable ? 'Online' : 'Offline'}`);
            }}
          >
            Toggle
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="dashboard-stats-grid" style={{ marginBottom: '2rem' }}>
        <StatCard
          title="Total Consultations"
          value={doctorAppointments.length}
          subtext="Appointments booked"
          icon={Calendar}
          theme="mint"
        />
        <StatCard
          title="Patient Satisfaction"
          value="4.9 / 5"
          subtext="Based on verified reviews"
          icon={CheckCircle2}
          theme="mint"
        />
        <StatCard
          title="Clinical Specialization"
          value={user?.specialization || 'Cardiology'}
          subtext="Active license"
          icon={Stethoscope}
          theme="violet"
        />
      </div>

      {/* Tab Switcher */}
      <div className="portal-tabs-row">
        <button
          type="button"
          className={`tab-nav-btn ${activeTab === 'appointments' ? 'active' : ''}`}
          onClick={() => setActiveTab('appointments')}
        >
          Scheduled Consultations ({doctorAppointments.length})
        </button>
        <button
          type="button"
          className={`tab-nav-btn ${activeTab === 'prescribe' ? 'active' : ''}`}
          onClick={() => setActiveTab('prescribe')}
        >
          Issue Electronic Prescription
        </button>
      </div>

      {/* Tab 1: Scheduled Appointments Queue */}
      {activeTab === 'appointments' && (
        <div className="glass-panel" style={{ overflowX: 'auto', padding: '1rem' }}>
          <table className="doctor-appt-table">
            <thead>
              <tr>
                <th>Booking Ref</th>
                <th>Patient Details</th>
                <th>Format</th>
                <th>Scheduled Slot</th>
                <th>Chief Complaints</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {doctorAppointments.map((apt) => (
                <tr key={apt.id}>
                  <td style={{ fontWeight: 700, color: 'var(--accent-mint)' }}>{apt.id}</td>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{apt.patientName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{apt.patientPhone}</div>
                  </td>
                  <td>
                    <span className="mode-tag">{apt.mode}</span>
                  </td>
                  <td>
                    <div style={{ color: 'var(--text-primary)' }}>{apt.date}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{apt.time}</div>
                  </td>
                  <td style={{ maxWidth: 220, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {apt.symptoms}
                  </td>
                  <td>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: apt.status === 'upcoming' ? 'var(--accent-mint)' : 'var(--text-muted)'
                      }}
                    >
                      {apt.status.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    {apt.status === 'upcoming' ? (
                      <button
                        type="button"
                        className="btn-book-doctor"
                        style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                        onClick={() => {
                          setRxPatientName(apt.patientName);
                          setActiveTab('prescribe');
                          showInfo(`Initiating digital prescription for ${apt.patientName}`);
                        }}
                      >
                        Write Rx
                      </button>
                    ) : (
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Completed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 2: Issue Electronic Prescription Form */}
      {activeTab === 'prescribe' && (
        <div className="glass-panel" style={{ padding: '2rem', maxWidth: 700, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.25rem' }}>
            <FileText size={24} color="var(--accent-mint)" />
            <div>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', margin: 0 }}>
                Write Clinical Prescription
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                Prescription will be cryptographically tagged with clinician credentials and delivered to the patient's Digital Vault.
              </p>
            </div>
          </div>

          <form onSubmit={handleIssuePrescription}>
            <TextInput
              label="Patient Name"
              value={rxPatientName}
              onChange={(e) => setRxPatientName(e.target.value)}
              required
            />

            <TextInput
              label="Primary Clinical Diagnosis"
              placeholder="e.g. Essential Hypertension & Dyslipidemia follow-up"
              value={rxDiagnosis}
              onChange={(e) => setRxDiagnosis(e.target.value)}
              required
            />

            <div className="form-field-group">
              <label className="form-label">Medications & Regimen</label>
              <textarea
                className="form-control-textarea"
                rows={3}
                placeholder="e.g. 1. Tab Atorvastatin 20mg — 1 OD at bedtime&#10;2. Tab Telmisartan 40mg — 1 OD morning after breakfast"
                value={rxMedicines}
                onChange={(e) => setRxMedicines(e.target.value)}
                required
              />
            </div>

            <div className="form-field-group">
              <label className="form-label">Dietary & Lifestyle Advice</label>
              <textarea
                className="form-control-textarea"
                rows={2}
                placeholder="Low salt diet, brisk walk 30 mins daily, follow up in 3 months."
                value={rxAdvice}
                onChange={(e) => setRxAdvice(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '1.5rem' }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setActiveTab('appointments')}
              >
                Cancel
              </button>
              <button type="submit" className="btn-upload-record">
                <CheckCircle2 size={16} /> Sign & Push to Patient Vault
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
