import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, ShieldAlert, Heart, ExternalLink, Mail, Phone } from 'lucide-react';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="medlife-footer">
      <div className="container footer-content">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-col brand-col">
            <Link to="/" className="brand-logo footer-logo">
              <div className="brand-icon-wrapper">
                <Activity className="brand-pulse-icon" size={22} />
              </div>
              <div className="brand-text">
                <span className="brand-name">Med<span className="brand-accent">Life</span></span>
                <span className="brand-tagline">SMART ECOSYSTEM</span>
              </div>
            </Link>
            <p className="footer-desc">
              An integrated dark-mode healthcare ecosystem uniting digital medical records, medicine knowledge, verified clinician bookings, community blood donors, and instant emergency alerts.
            </p>
            <div className="footer-badge-student">
              <span className="student-dot" />
              <span>B.Tech CSE (AI & ML) — Frontend Engineering Project</span>
            </div>
          </div>

          {/* Quick Ecosystem Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Ecosystem</h4>
            <ul className="footer-links">
              <li><Link to="/medicines">Medicine Database</Link></li>
              <li><Link to="/doctors">Find Clinicians</Link></li>
              <li><Link to="/vault">Medical Vault</Link></li>
              <li><Link to="/blood-donors">Blood Donors Directory</Link></li>
              <li><Link to="/diagnostics">Diagnostic Labs</Link></li>
              <li><Link to="/reminders">Medicine Reminders</Link></li>
            </ul>
          </div>

          {/* Clinical Portals */}
          <div className="footer-col">
            <h4 className="footer-heading">Portals & Emergency</h4>
            <ul className="footer-links">
              <li><Link to="/dashboard">Patient Dashboard</Link></li>
              <li><Link to="/doctor-portal">Doctor Clinical Portal</Link></li>
              <li><Link to="/emergency" className="footer-emergency-link"><ShieldAlert size={14} /> SOS Safety Center</Link></li>
              <li><Link to="/login">Sign In / Role Access</Link></li>
              <li><Link to="/register">Create Account</Link></li>
            </ul>
          </div>

          {/* Emergency & Safety Notice */}
          <div className="footer-col">
            <h4 className="footer-heading">Emergency Disclaimer</h4>
            <div className="emergency-disclaimer-box">
              <p>
                <strong>Immediate Medical Emergencies:</strong> MedLife SOS is a supportive alert mechanism. For life-threatening emergencies, immediately call national emergency helplines:
              </p>
              <div className="emergency-numbers">
                <span className="num-pill red">Ambulance: 102 / 108</span>
                <span className="num-pill">National Emergency: 112</span>
              </div>
            </div>
          </div>
        </div>

        {/* Legal & Educational Notice Bar */}
        <div className="footer-bottom">
          <div className="footer-legal-notice">
            <p>
              <strong>Educational Demonstration:</strong> MedLife is an academic prototype designed for frontend engineering coursework. It does not replace professional medical diagnosis, prescription advice, or official emergency services. No real medical records are transmitted to third parties without verified authorization.
            </p>
          </div>

          <div className="footer-copyright-row">
            <p>© {new Date().getFullYear()} MedLife Smart Healthcare Ecosystem. Built with React & Modern Web Technologies.</p>
            <div className="footer-sub-links">
              <span>Privacy Policy</span>
              <span>Terms of Use</span>
              <span>Accessibility</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
