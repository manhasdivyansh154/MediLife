import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  FolderHeart,
  Pill,
  Stethoscope,
  ShieldAlert,
  Clock,
  Droplet,
  FlaskConical,
  Users,
  CheckCircle2,
  Calendar,
  Sparkles,
  Heart,
  AlertTriangle,
  Play
} from 'lucide-react';
import { useEmergency } from '../context/EmergencyContext';
import './LandingPage.css';

export const LandingPage = () => {
  const { triggerEmergencyCountdown } = useEmergency();

  const featurePillars = [
    {
      title: 'Digital Medical Vault',
      desc: 'Securely catalog lifetime prescriptions, diagnostic panels, radiology imaging, and vaccination certificates in an encrypted patient timeline.',
      icon: FolderHeart,
      color: 'mint',
      link: '/vault'
    },
    {
      title: 'Medicine Knowledge Base',
      desc: 'Explore over 50+ thoroughly curated monographs covering indications, mechanisms, dosage formulations, precautions, and contraindications.',
      icon: Pill,
      color: 'violet',
      link: '/medicines'
    },
    {
      title: 'Doctor Appointments',
      desc: 'Filter verified medical specialists across cardiology, neurology, pediatrics, and schedule multi-format telehealth or in-clinic visits.',
      icon: Stethoscope,
      color: 'mint',
      link: '/doctors'
    },
    {
      title: 'Emergency SOS Broadcast',
      desc: 'Instant distress alert transmitting GPS coordinates to your 4 primary emergency contacts with triple-click desktop and mobile shortcuts.',
      icon: ShieldAlert,
      color: 'emergency',
      link: '/emergency'
    },
    {
      title: 'Medicine Reminders',
      desc: 'Customized daily dosage alarms with adherence tracking, taken/skipped logs, and clinical prescription sync.',
      icon: Clock,
      color: 'mint',
      link: '/reminders'
    },
    {
      title: 'City-Wise Blood Donors',
      desc: 'Connect critical transfusion needs with volunteer donors across 8 major metropolitan zones with privacy-first contact reveal workflows.',
      icon: Droplet,
      color: 'emergency',
      link: '/blood-donors'
    },
    {
      title: 'Pathology & Diagnostics',
      desc: 'Compare lab pricing, schedule comprehensive preventive health panels, and arrange certified home sample collection.',
      icon: FlaskConical,
      color: 'violet',
      link: '/diagnostics'
    },
    {
      title: 'Patient & Doctor Portals',
      desc: 'Role-aware interfaces allowing authorized clinicians to issue signed digital prescriptions directly into patient vaults.',
      icon: Users,
      color: 'mint',
      link: '/login'
    }
  ];

  return (
    <div className="page-wrapper">
      {/* 1. HERO SECTION */}
      <section className="hero-section container">
        <div className="hero-grid">
          {/* Left Text Column */}
          <div className="hero-content">
            <div className="hero-badge-pill">
              <Sparkles size={14} />
              <span>Next-Generation Healthcare Architecture</span>
            </div>

            <h1 className="hero-headline">
              Your Health. <br />
              <span className="text-gradient-mint">One Connected Ecosystem.</span>
            </h1>

            <p className="hero-description">
              Manage medical records, discover medicines, connect with doctors, and stay prepared for every health need — all in one place.
            </p>

            <div className="hero-cta-group">
              <Link to="/medicines" className="btn-hero-primary">
                <span>Explore MedLife</span>
                <ArrowRight size={17} />
              </Link>
              <a href="#features" className="btn-hero-secondary">
                <span>Explore Features</span>
              </a>
            </div>

            {/* Quick Emergency Shortcut Hint */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>
              <span className="status-dot danger" />
              <span>Emergency SOS active: Triple-click anywhere on site or press Ctrl+Alt+E</span>
            </div>
          </div>

          {/* Right Column: Interactive Dashboard Mockup Preview */}
          <div className="hero-preview-container">
            <div className="preview-glow-backdrop" />

            <div className="hero-dashboard-mockup glass-panel-elevated">
              {/* Window Bar */}
              <div className="mockup-window-header">
                <div className="mockup-dots">
                  <span className="mockup-dot red" />
                  <span className="mockup-dot yellow" />
                  <span className="mockup-dot green" />
                </div>
                <div className="mockup-status-live">
                  <span className="status-dot active" />
                  <span>MEDLIFE LIVE CLINICAL PREVIEW</span>
                </div>
              </div>

              {/* Mockup Preview Cards Stack */}
              <div className="mockup-cards-stack">
                {/* Upcoming Visit Preview */}
                <div className="mockup-card-item">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: 38, height: 38, borderRadius: 8, background: 'var(--accent-mint-subtle)', color: 'var(--accent-mint)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Stethoscope size={18} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        Dr. Arvind Swaminathan
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        Cardiology • Tomorrow 10:00 AM (Video)
                      </div>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.72rem', color: 'var(--accent-mint)', fontWeight: 600, background: 'rgba(85,230,193,0.1)', padding: '3px 8px', borderRadius: 20 }}>
                    Confirmed
                  </span>
                </div>

                {/* Medicine Reminder Preview */}
                <div className="mockup-card-item">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: 38, height: 38, borderRadius: 8, background: 'var(--accent-violet-subtle)', color: 'var(--accent-violet)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Pill size={18} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        Atorvastatin 20mg
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        Today at 09:00 PM • Bedtime Dose
                      </div>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.72rem', color: '#FFC857', fontWeight: 600 }}>
                    Scheduled
                  </span>
                </div>

                {/* Medical Vault Scan Preview */}
                <div className="mockup-card-item">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: 38, height: 38, borderRadius: 8, background: 'rgba(255,255,255,0.06)', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <FolderHeart size={18} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        Comprehensive Lipid Panel
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        Metropolis Lab • Signed Oct 14
                      </div>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.72rem', color: 'var(--accent-mint)' }}>
                    PDF 1.2MB
                  </span>
                </div>

                {/* SOS Ready Preview */}
                <div
                  className="mockup-card-item"
                  style={{ borderColor: 'var(--border-emergency)', background: 'rgba(255,82,99,0.08)', cursor: 'pointer' }}
                  onClick={triggerEmergencyCountdown}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <ShieldAlert size={20} color="var(--accent-emergency)" />
                    <div>
                      <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--accent-emergency)' }}>
                        Emergency SOS Standby
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        3 Emergency Contacts Synced • GPS Active
                      </div>
                    </div>
                  </div>
                  <span style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--accent-emergency)' }}>
                    TEST ALERT →
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DEMO PLATFORM METRICS BANNER */}
      <section className="platform-stats-banner container">
        <div className="stats-grid-row">
          <div className="stat-metric-card glass-panel">
            <div className="stat-metric-num">50+</div>
            <div className="stat-metric-title">Curated Medicine Monographs</div>
            <div className="stat-metric-sub">Demonstration Database</div>
          </div>
          <div className="stat-metric-card glass-panel">
            <div className="stat-metric-num">10+</div>
            <div className="stat-metric-title">Clinical Specialties</div>
            <div className="stat-metric-sub">Verified Clinicians & Labs</div>
          </div>
          <div className="stat-metric-card glass-panel">
            <div className="stat-metric-num">8</div>
            <div className="stat-metric-title">Metropolitan Cities Covered</div>
            <div className="stat-metric-sub">Active Blood Donor Network</div>
          </div>
          <div className="stat-metric-card glass-panel">
            <div className="stat-metric-num">100%</div>
            <div className="stat-metric-title">Client-Side Privacy Demonstration</div>
            <div className="stat-metric-sub">Zero-Tracking Prototype</div>
          </div>
        </div>
      </section>

      {/* 3. FEATURE SHOWCASE (8 DISTINCT PILLARS) */}
      <section id="features" className="features-section container">
        <div className="section-centered-header">
          <span className="section-tag">Integrated Ecosystem</span>
          <h2 className="section-main-heading">
            Eight Unified Pillars of <span className="text-gradient-mint">Modern Healthcare</span>
          </h2>
          <p className="section-desc">
            Engineered with a cohesive design system and interactive components that bridge patients, doctors, laboratories, and emergency networks.
          </p>
        </div>

        <div className="features-grid-8">
          {featurePillars.map((feat, index) => (
            <div key={index} className="feature-box glass-panel">
              <div>
                <div className={`feature-icon-bubble stat-icon-wrapper ${feat.color}`}>
                  <feat.icon size={24} />
                </div>
                <h3 className="feature-title">{feat.title}</h3>
                <p className="feature-text">{feat.desc}</p>
              </div>

              <Link to={feat.link} className="feature-explore-link">
                <span>Explore Feature</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 4. HOW MEDLIFE WORKS */}
      <section className="how-it-works-section">
        <div className="container">
          <div className="section-centered-header">
            <span className="section-tag">Architecture Workflow</span>
            <h2 className="section-main-heading">How MedLife Operates</h2>
            <p className="section-desc">
              Three seamless steps from health discovery to lifetime digital record security.
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-card glass-panel">
              <div className="step-number">01</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Create Patient Identity</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Register your profile with verified blood group, active drug allergies, and configure up to four primary emergency contacts.
              </p>
            </div>

            <div className="step-card glass-panel">
              <div className="step-number">02</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Connect & Consult</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Discover verified specialists, book video or in-clinic slots without duplicate collisions, and explore vetted medicine indications.
              </p>
            </div>

            <div className="step-card glass-panel">
              <div className="step-number">03</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Manage & Stay Prepared</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                Track daily dose adherence, index clinical pathology scans in your vault, and utilize one-touch SOS during emergencies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PATIENT & DOCTOR BENEFITS */}
      <section className="container" style={{ padding: '5rem 0' }}>
        <div className="section-centered-header">
          <span className="section-tag">Value Proposition</span>
          <h2 className="section-main-heading">Empowering Both Patients & Clinicians</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <div className="glass-panel" style={{ padding: '2.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.25rem' }}>
              <div style={{ background: 'var(--accent-mint-subtle)', padding: 10, borderRadius: 8, color: 'var(--accent-mint)' }}>
                <Activity size={24} />
              </div>
              <h3 style={{ fontSize: '1.3rem' }}>For Patients & Families</h3>
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CheckCircle2 size={16} color="var(--accent-mint)" /> Unified digital vault replacing physical paper files
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CheckCircle2 size={16} color="var(--accent-mint)" /> Rapid distress alert with triple-click desktop/mobile shortcut
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CheckCircle2 size={16} color="var(--accent-mint)" /> Transparent diagnostic pricing and home collection booking
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CheckCircle2 size={16} color="var(--accent-mint)" /> Adherence tracking with daily taken/skipped medication logs
              </li>
            </ul>
          </div>

          <div className="glass-panel" style={{ padding: '2.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.25rem' }}>
              <div style={{ background: 'var(--accent-violet-subtle)', padding: 10, borderRadius: 8, color: 'var(--accent-violet)' }}>
                <Stethoscope size={24} />
              </div>
              <h3 style={{ fontSize: '1.3rem' }}>For Doctors & Clinics</h3>
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CheckCircle2 size={16} color="var(--accent-violet)" /> Streamlined electronic prescription delivery to patient vaults
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CheckCircle2 size={16} color="var(--accent-violet)" /> Live toggle for telehealth availability and appointment slot control
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CheckCircle2 size={16} color="var(--accent-violet)" /> Fast access to verified patient allergy histories and past lab reports
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CheckCircle2 size={16} color="var(--accent-violet)" /> Transparent verification badges based on official council credentials
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION BOTTOM BANNER */}
      <section className="cta-bottom-banner container">
        <div className="cta-box-inner glass-panel-elevated">
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 800, marginBottom: '1rem', color: '#FFFFFF' }}>
            Experience the Future of Connected Healthcare
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: 580, margin: '0 auto 2rem' }}>
            Explore the prototype with demo credentials or create your personal account to test medical vaults, appointment booking, and emergency SOS alerts.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn-hero-primary">
              <span>Create Free Account</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/login" className="btn-hero-secondary">
              <span>1-Click Demo Login</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
