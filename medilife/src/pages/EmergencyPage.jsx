import React, { useState } from 'react';
import {
  ShieldAlert,
  Phone,
  Plus,
  Trash2,
  CheckCircle2,
  Star,
  MapPin,
  AlertTriangle,
  PlayCircle,
  HelpCircle,
  PhoneCall,
  Save,
  MessageSquare
} from 'lucide-react';
import { useEmergency } from '../context/EmergencyContext';
import { useToast } from '../context/ToastContext';
import { TextInput } from '../components/common/Forms/TextInput';
import { SelectInput } from '../components/common/Forms/SelectInput';
import { validatePhone } from '../utils/validation';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import './EmergencyPage.css';

export const EmergencyPage = () => {
  const {
    contacts,
    addContact,
    deleteContact,
    setPrimaryContact,
    emergencyMessage,
    setEmergencyMessage,
    shareLocation,
    setShareLocation,
    triggerEmergencyCountdown,
    setDrillMode,
    alertLogs
  } = useEmergency();

  const { showSuccess, showError, showInfo } = useToast();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [contactToDelete, setContactToDelete] = useState(null);

  // New Contact Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [relationship, setRelationship] = useState('Parent');
  const [priority, setPriority] = useState('Primary');
  const [phoneError, setPhoneError] = useState(null);

  // Custom Message state
  const [messageDraft, setMessageDraft] = useState(emergencyMessage);

  const handleAddContactSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      showError('Please enter contact full name');
      return;
    }
    const pErr = validatePhone(phone);
    if (pErr) {
      setPhoneError(pErr);
      return;
    }

    const res = addContact({
      name,
      phone,
      relationship,
      priority,
      isPrimary: contacts.length === 0
    });

    if (res.success) {
      showSuccess(`Added ${name} to your emergency safety network`);
      setIsAddModalOpen(false);
      setName('');
      setPhone('');
    } else {
      showError(res.error);
    }
  };

  const handleSaveMessage = () => {
    if (!messageDraft.trim()) {
      showError('Emergency message cannot be empty');
      return;
    }
    setEmergencyMessage(messageDraft);
    showSuccess('Custom emergency broadcast message saved!');
  };

  const triggerLiveEmergency = () => {
    setDrillMode(false);
    triggerEmergencyCountdown();
  };

  const triggerPracticeDrill = () => {
    setDrillMode(true);
    triggerEmergencyCountdown();
    showInfo('Emergency Drill Mode active. Testing alert workflow safely.');
  };

  return (
    <div className="page-wrapper container">
      {/* Header */}
      <div className="emergency-page-hero">
        <h1 className="emergency-page-title">Emergency SOS Safety Center</h1>
        <p className="emergency-page-subtext">
          Instant multi-contact broadcast dispatching GPS coordinates and custom distress alerts. Designed for acute clinical crises, severe allergic reactions, and sudden trauma.
        </p>
      </div>

      {/* GIANT CENTRAL SOS TRIGGER */}
      <div className="big-sos-trigger-card glass-panel">
        <span className="status-dot danger" style={{ width: 10, height: 10 }} />
        <h2 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginTop: 8 }}>
          Press to Trigger Emergency SOS
        </h2>
        <p className="sos-trigger-caption">
          Starts a safe 5-second countdown with an audible warning and an instant "I Am Safe" cancel option before alert transmission.
        </p>

        <button
          type="button"
          className="giant-sos-button"
          onClick={triggerLiveEmergency}
          aria-label="Activate Emergency SOS Alert"
        >
          <ShieldAlert size={48} />
          <span className="giant-sos-text">SOS</span>
          <span className="giant-sos-sub">BROADCAST</span>
        </button>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="sos-practice-drill-btn"
            onClick={triggerPracticeDrill}
          >
            <PlayCircle size={16} />
            <span>Test Safety Practice Drill (No live SMS)</span>
          </button>
        </div>
      </div>

      {/* QUICK NATIONAL HELPLINE BUTTONS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '3rem' }}>
        <a href="tel:112" className="glass-panel" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '14px', borderColor: 'var(--border-emergency)' }}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--accent-emergency-subtle)', color: 'var(--accent-emergency)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <PhoneCall size={20} />
          </div>
          <div>
            <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)' }}>Dial 112</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>National Unified Emergency Services</div>
          </div>
        </a>

        <a href="tel:108" className="glass-panel" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '14px', borderColor: 'rgba(255, 200, 87, 0.4)' }}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--accent-warning-subtle)', color: 'var(--accent-warning)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <PhoneCall size={20} />
          </div>
          <div>
            <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)' }}>Dial 102 / 108</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Government Disaster & Ambulance Support</div>
          </div>
        </a>
      </div>

      {/* SECTION: EMERGENCY CONTACTS */}
      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
              Designated Emergency Contacts ({contacts.length} / 4)
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              These individuals receive real-time SMS broadcasts and approximate GPS coordinates during SOS activations.
            </p>
          </div>

          {contacts.length < 4 && (
            <button
              type="button"
              className="btn-add-reminder"
              onClick={() => setIsAddModalOpen(true)}
            >
              <Plus size={16} />
              <span>Add Emergency Contact</span>
            </button>
          )}
        </div>

        <div className="emergency-contacts-grid">
          {contacts.map((c) => (
            <div
              key={c.id}
              className={`emergency-contact-card glass-panel ${c.isPrimary ? 'is-primary' : ''}`}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.74rem', color: 'var(--accent-violet)', fontWeight: 600 }}>
                    {c.relationship} • {c.priority}
                  </span>
                  {c.isPrimary && <span className="contact-primary-tag">Primary Contact</span>}
                </div>

                <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', marginBottom: '4px' }}>{c.name}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--accent-mint)', fontWeight: 600, fontFamily: 'monospace' }}>
                  {c.phone}
                </p>
              </div>

              <div className="contact-card-actions">
                {!c.isPrimary ? (
                  <button
                    type="button"
                    className="btn-make-primary"
                    onClick={() => setPrimaryContact(c.id)}
                  >
                    Set as Primary
                  </button>
                ) : (
                  <span style={{ fontSize: '0.75rem', color: 'var(--accent-mint)' }}>Default First Responder</span>
                )}

                <button
                  type="button"
                  className="btn-delete-record"
                  onClick={() => setContactToDelete(c)}
                  title="Remove contact"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION: MESSAGE CUSTOMIZATION & LOCATION */}
      <div className="message-customization-card glass-panel">
        <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
          Custom Emergency Message Payload
        </h3>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
          Configure the default SMS payload transmitted to all recipients when SOS triggers.
        </p>

        <div className="form-field-group">
          <textarea
            className="form-control-textarea"
            rows={3}
            value={messageDraft}
            onChange={(e) => setMessageDraft(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginTop: '1rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            <input
              type="checkbox"
              checked={shareLocation}
              onChange={(e) => setShareLocation(e.target.checked)}
              style={{ accentColor: 'var(--accent-mint)', width: 16, height: 16 }}
            />
            <span>Attach live GPS device coordinates to alert payload</span>
          </label>

          <button type="button" className="btn-upload-record" onClick={handleSaveMessage}>
            <Save size={16} />
            <span>Save Message</span>
          </button>
        </div>
      </div>

      {/* TRIPLE CLICK SHORTCUT GUIDE (Section 10 requirement) */}
      <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '2.5rem', borderLeft: '4px solid var(--accent-mint)' }}>
        <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <HelpCircle size={18} color="var(--accent-mint)" />
          Rapid Emergency Shortcut Active Everywhere
        </h4>
        <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          In an urgent situation, you do not need to navigate to this page. Simply <strong>Triple-Click or Triple-Tap</strong> anywhere on the MedLife interface within 900ms, or press <kbd style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-medium)', padding: '2px 6px', borderRadius: 4, color: 'var(--accent-emergency)' }}>Ctrl + Alt + E</kbd>. The accessible 5-second countdown will immediately engage.
        </p>
      </div>

      {/* AUDIT LOG TABLE */}
      <div style={{ marginTop: '3rem' }}>
        <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', marginBottom: '1rem' }}>
          SOS Activation & Drill Audit Log
        </h3>
        <div className="glass-panel" style={{ overflowX: 'auto' }}>
          <table className="alert-history-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Mode / Trigger</th>
                <th>Contacts Notified</th>
                <th>Status</th>
                <th>GPS Tag</th>
              </tr>
            </thead>
            <tbody>
              {alertLogs.map((log) => (
                <tr key={log.id}>
                  <td style={{ color: 'var(--text-primary)' }}>{log.timestamp}</td>
                  <td>
                    <span style={{ color: log.mode.includes('Drill') ? 'var(--accent-mint)' : 'var(--accent-emergency)', fontWeight: 600 }}>
                      {log.mode}
                    </span>
                  </td>
                  <td>{log.contactsNotified} Recipients</td>
                  <td>{log.status}</td>
                  <td>{log.locationAttached ? '19.0760° N, 72.8777° E' : 'Omitted'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Contact Modal */}
      {isAddModalOpen && (
        <div className="medicine-modal-backdrop" role="dialog" aria-modal="true">
          <div className="preview-modal-card glass-panel-elevated">
            <button type="button" className="modal-close-btn" onClick={() => setIsAddModalOpen(false)}>
              <X size={20} />
            </button>

            <h2 style={{ fontSize: '1.35rem', marginBottom: '4px' }}>Add Emergency Contact</h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Add a trusted family member, guardian, or primary physician to receive instant SOS alerts.
            </p>

            <form onSubmit={handleAddContactSubmit}>
              <TextInput
                label="Contact Full Name"
                placeholder="e.g. Vikram Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <TextInput
                label="Mobile Phone Number"
                placeholder="+91 98201 22334"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setPhoneError(null);
                }}
                error={phoneError}
                required
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <SelectInput
                  label="Relationship"
                  options={['Parent', 'Spouse', 'Sibling', 'Child', 'Close Friend', 'Family Physician', 'Colleague']}
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  required
                />

                <SelectInput
                  label="Priority Level"
                  options={['Primary', 'Secondary', 'Tertiary', 'Medical Clinician']}
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '1.5rem' }}>
                <button type="button" className="btn-secondary" onClick={() => setIsAddModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-upload-record">
                  Save Emergency Contact
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!contactToDelete}
        title="Remove Emergency Contact?"
        message={`Are you sure you want to remove ${contactToDelete?.name} from your SOS safety network?`}
        confirmText="Remove Contact"
        onConfirm={() => {
          deleteContact(contactToDelete.id);
          showSuccess(`Removed ${contactToDelete.name} from emergency contacts`);
          setContactToDelete(null);
        }}
        onCancel={() => setContactToDelete(null)}
      />
    </div>
  );
};
