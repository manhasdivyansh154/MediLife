import React, { useState } from 'react';
import {
  Bell,
  Plus,
  CheckCircle2,
  Clock,
  Calendar,
  Trash2,
  AlertCircle,
  Pill,
  Check,
  X,
  Volume2
} from 'lucide-react';
import { mockReminders } from '../data/mockReminders';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from '../context/ToastContext';
import { TextInput } from '../components/common/Forms/TextInput';
import { SelectInput } from '../components/common/Forms/SelectInput';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { EmptyState } from '../components/common/EmptyState';
import confetti from 'canvas-confetti';
import './RemindersPage.css';

export const RemindersPage = () => {
  const [reminders, setReminders] = useLocalStorage('medlife_reminders', mockReminders);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [reminderToDelete, setReminderToDelete] = useState(null);

  // New Reminder Form State
  const [medName, setMedName] = useState('');
  const [dosage, setDosage] = useState('');
  const [instructions, setInstructions] = useState('');
  const [frequency, setFrequency] = useState('Daily');
  const [scheduledTime, setScheduledTime] = useState('09:00');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState('');
  const [doctor, setDoctor] = useState('');
  const [notes, setNotes] = useState('');

  const { showSuccess, showInfo, showError } = useToast();

  // Mark dosage taken
  const handleMarkDose = (reminderId, doseId, status) => {
    setReminders((prev) =>
      prev.map((rem) => {
        if (rem.id === reminderId) {
          const updatedDoses = rem.todayDoses.map((d) => (d.id === doseId ? { ...d, status } : d));
          return {
            ...rem,
            todayDoses: updatedDoses,
            logs: [
              {
                date: new Date().toISOString().split('T')[0],
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                status
              },
              ...rem.logs
            ]
          };
        }
        return rem;
      })
    );

    if (status === 'taken') {
      showSuccess('Dose recorded as taken! Great adherence.');
      confetti({ particleCount: 40, spread: 50 });
    } else {
      showInfo('Dose marked as skipped.');
    }
  };

  // Add reminder
  const handleAddReminder = (e) => {
    e.preventDefault();
    if (!medName.trim()) {
      showError('Please enter medicine name');
      return;
    }
    if (!dosage.trim()) {
      showError('Please enter dosage');
      return;
    }

    const newRem = {
      id: `rem-${Date.now()}`,
      medicineName: medName,
      dosage,
      instructions: instructions || 'Take with water as directed',
      frequency,
      times: [scheduledTime],
      startDate,
      endDate: endDate || 'Ongoing',
      prescribingDoctor: doctor || 'Self Added / Primary Physician',
      notes,
      status: 'active',
      logs: [],
      todayDoses: [
        {
          id: `td-${Date.now()}`,
          time: scheduledTime,
          status: 'pending'
        }
      ]
    };

    setReminders((prev) => [newRem, ...prev]);
    showSuccess(`Reminder scheduled for ${medName}!`);
    setIsAddOpen(false);
    // Reset form
    setMedName('');
    setDosage('');
    setInstructions('');
    setDoctor('');
    setNotes('');
  };

  const confirmDelete = () => {
    if (reminderToDelete) {
      setReminders((prev) => prev.filter((r) => r.id !== reminderToDelete.id));
      showSuccess(`Deleted reminder for ${reminderToDelete.medicineName}`);
      setReminderToDelete(null);
    }
  };

  // Stats calculation
  const totalTodayDoses = reminders.flatMap((r) => r.todayDoses || []);
  const takenCount = totalTodayDoses.filter((d) => d.status === 'taken').length;
  const pendingCount = totalTodayDoses.filter((d) => d.status === 'pending').length;

  return (
    <div className="page-wrapper container">
      {/* Header */}
      <div className="reminders-hero-section">
        <div>
          <h1 className="reminders-title">
            Medicine <span className="text-gradient-mint">Reminder Schedules</span>
          </h1>
          <p className="reminders-subtext">
            Track daily prescription compliance, record taken and skipped doses, and maintain healthy treatment adherence.
          </p>
        </div>
        <button
          type="button"
          className="btn-add-reminder"
          onClick={() => setIsAddOpen(true)}
        >
          <Plus size={18} />
          <span>Add Reminder</span>
        </button>
      </div>

      {/* Today Compliance Banner */}
      <div className="today-progress-card glass-panel">
        <div className="progress-info">
          <span className="status-dot active" style={{ display: 'inline-block', marginBottom: 6 }} />
          <h3 className="progress-heading">Today's Medication Progress</h3>
          <p className="progress-sub">
            {pendingCount === 0 && totalTodayDoses.length > 0
              ? 'All prescribed doses for today completed! Excellent work.'
              : `You have ${pendingCount} pending medication dose${pendingCount === 1 ? '' : 's'} remaining today.`}
          </p>
        </div>

        <div className="progress-stats-pill">
          <div className="progress-stat-col">
            <span className="stat-huge-number">{takenCount}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Taken</span>
          </div>
          <div style={{ width: 1, height: 40, background: 'var(--border-medium)' }} />
          <div className="progress-stat-col">
            <span className="stat-huge-number" style={{ color: pendingCount > 0 ? '#FFC857' : 'var(--text-muted)' }}>
              {pendingCount}
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Pending</span>
          </div>
        </div>
      </div>

      {/* TODAY'S DOSES LIST */}
      <div className="today-schedule-section">
        <h3 className="section-subheading">
          <Clock size={18} color="var(--accent-mint)" />
          Today's Dose Schedule
        </h3>

        {totalTodayDoses.length > 0 ? (
          <div className="today-doses-grid">
            {reminders.map((rem) =>
              rem.todayDoses.map((dose) => (
                <div
                  key={dose.id}
                  className={`dose-card glass-panel ${dose.status === 'taken' ? 'taken' : 'pending'}`}
                >
                  <div>
                    <span className="dose-time-badge">
                      <Clock size={13} /> {dose.time}
                    </span>
                    <h4 className="dose-med-name">{rem.medicineName}</h4>
                    <p className="dose-instructions">{rem.dosage} • {rem.instructions}</p>
                  </div>

                  <div className="dose-actions">
                    {dose.status === 'taken' ? (
                      <span className="taken-status-pill">
                        <CheckCircle2 size={16} /> Taken
                      </span>
                    ) : (
                      <>
                        <button
                          type="button"
                          className="btn-mark-taken"
                          onClick={() => handleMarkDose(rem.id, dose.id, 'taken')}
                        >
                          <Check size={14} /> Take
                        </button>
                        <button
                          type="button"
                          className="btn-mark-skip"
                          onClick={() => handleMarkDose(rem.id, dose.id, 'skipped')}
                        >
                          Skip
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <EmptyState
            icon={Pill}
            title="No doses scheduled for today"
            description="Create a medication reminder schedule to track daily prescriptions."
            actionText="Add Dose Reminder"
            onAction={() => setIsAddOpen(true)}
          />
        )}
      </div>

      {/* ALL ACTIVE PRESCRIPTION SCHEDULES */}
      <div style={{ marginTop: '3rem' }}>
        <h3 className="section-subheading">
          <Calendar size={18} color="var(--accent-violet)" />
          Active Medication Regimens ({reminders.length})
        </h3>

        <div className="reminders-list-grid">
          {reminders.map((rem) => (
            <div key={rem.id} className="reminder-item-card glass-panel">
              <div>
                <div className="reminder-top">
                  <span className="frequency-tag">{rem.frequency}</span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    Times: {rem.times.join(', ')}
                  </span>
                </div>

                <h4 className="reminder-med-title">{rem.medicineName}</h4>
                <p className="reminder-dosage">{rem.dosage}</p>
                <p className="reminder-instructions">{rem.instructions}</p>

                <div className="reminder-meta-list">
                  <div><strong>Clinician:</strong> {rem.prescribingDoctor}</div>
                  <div><strong>Duration:</strong> {rem.startDate} to {rem.endDate}</div>
                  {rem.notes && <div><strong>Doctor Note:</strong> {rem.notes}</div>}
                </div>
              </div>

              <div className="reminder-footer">
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {rem.logs?.length || 0} doses logged
                </span>
                <button
                  type="button"
                  className="btn-delete-record"
                  onClick={() => setReminderToDelete(rem)}
                  title="Delete Reminder"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Reminder Modal */}
      {isAddOpen && (
        <div className="medicine-modal-backdrop" role="dialog" aria-modal="true">
          <div className="preview-modal-card glass-panel-elevated">
            <button type="button" className="modal-close-btn" onClick={() => setIsAddOpen(false)}>
              <X size={20} />
            </button>

            <h2 style={{ fontSize: '1.35rem', marginBottom: '4px' }}>Add Medicine Reminder</h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Set up personalized alerts and daily dosage trackers for your medication schedule.
            </p>

            <form onSubmit={handleAddReminder}>
              <TextInput
                label="Medicine Name"
                placeholder="e.g. Atorvastatin or Amoxicillin"
                value={medName}
                onChange={(e) => setMedName(e.target.value)}
                required
              />

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <TextInput
                  label="Dosage Strength"
                  placeholder="e.g. 20 mg (1 tablet)"
                  value={dosage}
                  onChange={(e) => setDosage(e.target.value)}
                  required
                />
                <SelectInput
                  label="Dosing Frequency"
                  options={['Daily', 'Twice Daily', 'Three Times Daily', 'Weekly', 'As Needed (SOS)']}
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <TextInput
                  label="Scheduled Time"
                  type="time"
                  value={scheduledTime}
                  onChange={(e) => setScheduledTime(e.target.value)}
                  required
                />
                <TextInput
                  label="Start Date"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </div>

              <TextInput
                label="Prescribing Clinician (Optional)"
                placeholder="e.g. Dr. Arvind Swaminathan"
                value={doctor}
                onChange={(e) => setDoctor(e.target.value)}
              />

              <div className="form-field-group">
                <label className="form-label">Instructions & Dietary Notes</label>
                <textarea
                  className="form-control-textarea"
                  rows={2}
                  placeholder="e.g. Take immediately after dinner with water. Avoid empty stomach."
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '1.25rem' }}>
                <button type="button" className="btn-secondary" onClick={() => setIsAddOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-add-reminder">
                  Save Reminder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      <ConfirmDialog
        isOpen={!!reminderToDelete}
        title="Remove Medication Schedule?"
        message={`Are you sure you want to stop reminders for "${reminderToDelete?.medicineName}"?`}
        confirmText="Remove Reminder"
        onConfirm={confirmDelete}
        onCancel={() => setReminderToDelete(null)}
      />
    </div>
  );
};
