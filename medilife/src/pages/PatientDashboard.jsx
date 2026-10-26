import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  Calendar,
  FolderHeart,
  Pill,
  ShieldAlert,
  Droplet,
  FlaskConical,
  Clock,
  ArrowRight,
  Plus,
  CheckCircle2,
  AlertTriangle,
  Heart,
  LogOut,
  Stethoscope,
  TrendingUp,
  FileText
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { useAuth } from '../context/AuthContext';
import { useAppointments } from '../context/AppointmentContext';
import { useVault } from '../context/VaultContext';
import { useEmergency } from '../context/EmergencyContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { mockReminders } from '../data/mockReminders';
import { StatCard } from '../components/common/StatCard';
import './PatientDashboard.css';

// Sample 6-Month Blood Pressure & Adherence Trend
const HEALTH_METRICS_DATA = [
  { month: 'May', systolic: 134, diastolic: 88, adherence: 88 },
  { month: 'Jun', systolic: 130, diastolic: 85, adherence: 92 },
  { month: 'Jul', systolic: 128, diastolic: 84, adherence: 90 },
  { month: 'Aug', systolic: 124, diastolic: 82, adherence: 96 },
  { month: 'Sep', systolic: 122, diastolic: 80, adherence: 94 },
  { month: 'Oct', systolic: 120, diastolic: 79, adherence: 98 }
];

export const PatientDashboard = () => {
  const { user, logout } = useAuth();
  const { appointments, cancelAppointment } = useAppointments();
  const { records } = useVault();
  const { contacts, triggerEmergencyCountdown } = useEmergency();
  const [reminders, setReminders] = useLocalStorage('medlife_reminders', mockReminders);
  const navigate = useNavigate();

  const upcomingAppointments = appointments.filter((a) => a.status === 'upcoming');
  const nextAppointment = upcomingAppointments[0];

  const todayDoses = reminders.flatMap((r) =>
    r.todayDoses.map((d) => ({ ...d, medicineName: r.medicineName, remId: r.id }))
  );
  const pendingDoses = todayDoses.filter((d) => d.status === 'pending');

  return (
    <div className="dashboard-layout">
      {/* Sidebar Navigation */}
      <aside className="dashboard-sidebar">
        <div>
          <div className="sidebar-profile-card">
            <img src={user?.avatarUrl} alt={user?.name} className="sidebar-avatar" />
            <div>
              <div className="sidebar-user-name">{user?.name}</div>
              <span className="sidebar-blood-badge">Blood Type: {user?.bloodGroup || 'O+'}</span>
            </div>
          </div>

          <ul className="sidebar-nav-list">
            <li>
              <Link to="/dashboard" className="sidebar-nav-btn active">
                <Activity size={18} />
                <span>Health Overview</span>
              </Link>
            </li>
            <li>
              <Link to="/vault" className="sidebar-nav-btn">
                <FolderHeart size={18} />
                <span>My Medical Vault</span>
              </Link>
            </li>
            <li>
              <Link to="/reminders" className="sidebar-nav-btn">
                <Clock size={18} />
                <span>Medicine Reminders</span>
              </Link>
            </li>
            <li>
              <Link to="/doctors" className="sidebar-nav-btn">
                <Stethoscope size={18} />
                <span>Doctor Bookings</span>
              </Link>
            </li>
            <li>
              <Link to="/medicines" className="sidebar-nav-btn">
                <Pill size={18} />
                <span>Medicine Database</span>
              </Link>
            </li>
            <li>
              <Link to="/blood-donors" className="sidebar-nav-btn">
                <Droplet size={18} />
                <span>Blood Donors</span>
              </Link>
            </li>
            <li>
              <Link to="/diagnostics" className="sidebar-nav-btn">
                <FlaskConical size={18} />
                <span>Pathology & Labs</span>
              </Link>
            </li>
            <li>
              <Link to="/emergency" className="sidebar-nav-btn emergency">
                <ShieldAlert size={18} />
                <span>Emergency SOS</span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="sidebar-footer">
          <button
            type="button"
            className="sidebar-nav-btn"
            style={{ color: 'var(--accent-emergency)' }}
            onClick={() => {
              logout();
              navigate('/');
            }}
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Dashboard Workspace */}
      <main className="dashboard-main-content">
        {/* Personalized Greeting */}
        <div className="dashboard-greeting-banner">
          <div>
            <h1 className="greeting-title">
              Good day, <span className="text-gradient-mint">{user?.name}</span> 👋
            </h1>
            <p className="greeting-sub">
              Your patient health summary is up to date. You have <strong>{pendingDoses.length}</strong> pending medication doses and <strong>{upcomingAppointments.length}</strong> upcoming consultation.
            </p>
          </div>

          <div className="quick-action-pill-buttons">
            <Link to="/vault" className="btn-quick-action">
              <FolderHeart size={15} /> Upload Record
            </Link>
            <Link to="/doctors" className="btn-quick-action">
              <Stethoscope size={15} /> Book Specialist
            </Link>
            <button
              type="button"
              className="btn-quick-action"
              style={{ color: 'var(--accent-emergency)', borderColor: 'var(--border-emergency)' }}
              onClick={triggerEmergencyCountdown}
            >
              <ShieldAlert size={15} /> Test SOS
            </button>
          </div>
        </div>

        {/* 4 Health Stat Cards */}
        <div className="dashboard-stats-grid">
          <StatCard
            title="Medical Vault Records"
            value={records.length}
            subtext="Prescriptions & lab reports"
            icon={FolderHeart}
            theme="mint"
          />
          <StatCard
            title="Scheduled Appointments"
            value={upcomingAppointments.length}
            subtext={nextAppointment ? `${nextAppointment.time}` : 'No active visits'}
            icon={Calendar}
            theme="violet"
          />
          <StatCard
            title="Med Adherence Rate"
            value="98%"
            subtext="Consistent for 30 days"
            icon={TrendingUp}
            theme="mint"
          />
          <StatCard
            title="Emergency Responders"
            value={`${contacts.length} / 4`}
            subtext="Ready for broadcast"
            icon={ShieldAlert}
            theme="emergency"
          />
        </div>

        {/* 2-Column Split: Upcoming Appointment & Today's Medicine */}
        <div className="dashboard-columns-split">
          {/* Left Column: Next Appointment & Chart */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Next Appointment Card */}
            <div className="dash-panel glass-panel">
              <div className="dash-panel-header">
                <h3 className="panel-title">
                  <Calendar size={18} color="var(--accent-mint)" />
                  Upcoming Doctor Appointment
                </h3>
                <Link to="/doctors" className="panel-link">
                  Book New Slot →
                </Link>
              </div>

              {nextAppointment ? (
                <div className="upcoming-appt-card">
                  <div className="appt-doctor-row">
                    <img
                      src={nextAppointment.doctorAvatar}
                      alt={nextAppointment.doctorName}
                      className="appt-doctor-avatar"
                    />
                    <div>
                      <h4 style={{ fontSize: '1.05rem', color: 'var(--text-primary)', margin: 0 }}>
                        {nextAppointment.doctorName}
                      </h4>
                      <p style={{ fontSize: '0.82rem', color: 'var(--accent-mint)', margin: 0 }}>
                        {nextAppointment.doctorSpecialty} • {nextAppointment.mode}
                      </p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>
                        {nextAppointment.hospital}
                      </p>
                    </div>
                  </div>

                  <div className="appt-date-pill">
                    <Clock size={13} /> {nextAppointment.date} at {nextAppointment.time}
                  </div>

                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '4px 0' }}>
                    <strong>Clinical Note:</strong> {nextAppointment.symptoms}
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '6px' }}>
                    <button
                      type="button"
                      className="btn-secondary"
                      style={{ fontSize: '0.78rem', padding: '6px 12px' }}
                      onClick={() => cancelAppointment(nextAppointment.id)}
                    >
                      Cancel Consultation
                    </button>
                    <Link
                      to="/doctors"
                      className="btn-quick-action"
                      style={{ fontSize: '0.78rem', padding: '6px 12px' }}
                    >
                      Reschedule
                    </Link>
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-muted)' }}>
                  <Calendar size={32} style={{ margin: '0 auto 8px', opacity: 0.5 }} />
                  <p style={{ fontSize: '0.88rem' }}>No upcoming doctor appointments scheduled.</p>
                </div>
              )}
            </div>

            {/* Health Trend Visualization (Recharts) */}
            <div className="dash-panel glass-panel">
              <div className="dash-panel-header">
                <h3 className="panel-title">
                  <TrendingUp size={18} color="var(--accent-mint)" />
                  Blood Pressure & Adherence Trend (Last 6 Months)
                </h3>
              </div>
              <div style={{ width: '100%', height: 210 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={HEALTH_METRICS_DATA}>
                    <defs>
                      <linearGradient id="colorSystolic" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#55E6C1" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#55E6C1" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorDiastolic" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B7CFF" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#8B7CFF" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" stroke="#64748B" fontSize={12} />
                    <YAxis stroke="#64748B" domain={[60, 150]} fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        background: '#121B2A',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: 8,
                        fontSize: 12
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="systolic"
                      stroke="#55E6C1"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorSystolic)"
                      name="Systolic BP (mmHg)"
                    />
                    <Area
                      type="monotone"
                      dataKey="diastolic"
                      stroke="#8B7CFF"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorDiastolic)"
                      name="Diastolic BP (mmHg)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', fontSize: '0.75rem', marginTop: 8 }}>
                <span style={{ color: 'var(--accent-mint)' }}>● Systolic (Target: &lt;120)</span>
                <span style={{ color: 'var(--accent-violet)' }}>● Diastolic (Target: &lt;80)</span>
              </div>
            </div>
          </div>

          {/* Right Column: Today's Meds & Recent Vault */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Today's Meds */}
            <div className="dash-panel glass-panel">
              <div className="dash-panel-header">
                <h3 className="panel-title">
                  <Pill size={18} color="var(--accent-mint)" />
                  Today's Medicines
                </h3>
                <Link to="/reminders" className="panel-link">
                  Manage →
                </Link>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {todayDoses.slice(0, 3).map((dose) => (
                  <div
                    key={dose.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 12px',
                      background: 'var(--bg-elevated)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-subtle)'
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                        {dose.medicineName}
                      </div>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        Scheduled: {dose.time}
                      </span>
                    </div>
                    {dose.status === 'taken' ? (
                      <span style={{ fontSize: '0.75rem', color: 'var(--accent-mint)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <CheckCircle2 size={14} /> Taken
                      </span>
                    ) : (
                      <span style={{ fontSize: '0.75rem', color: '#FFC857', fontWeight: 600 }}>
                        Pending
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Medical Vault Documents */}
            <div className="dash-panel glass-panel">
              <div className="dash-panel-header">
                <h3 className="panel-title">
                  <FolderHeart size={18} color="var(--accent-violet)" />
                  Recent Vault Reports
                </h3>
                <Link to="/vault" className="panel-link">
                  View All ({records.length}) →
                </Link>
              </div>

              <div className="activity-feed-list">
                {records.slice(0, 3).map((rec) => (
                  <div key={rec.id} className="activity-feed-item">
                    <div className="activity-icon-bullet">
                      <FileText size={16} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="activity-text-primary" style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                        {rec.title}
                      </div>
                      <div className="activity-text-time">
                        {rec.category} • {rec.recordDate}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Emergency Network Summary */}
            <div className="dash-panel glass-panel" style={{ borderColor: 'rgba(255, 82, 99, 0.3)' }}>
              <div className="dash-panel-header">
                <h3 className="panel-title" style={{ color: 'var(--accent-emergency)' }}>
                  <ShieldAlert size={18} /> Emergency Network
                </h3>
                <Link to="/emergency" className="panel-link" style={{ color: 'var(--accent-emergency)' }}>
                  Configure →
                </Link>
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                Primary responder: <strong>{contacts[0]?.name || 'Not configured'}</strong> ({contacts[0]?.phone || 'None'})
              </p>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Shortcuts: Triple-click anywhere on site or press Ctrl+Alt+E
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
