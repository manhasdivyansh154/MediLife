import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Activity,
  ShieldAlert,
  FolderHeart,
  Pill,
  UserCheck,
  Droplet,
  FlaskConical,
  Bell,
  Menu,
  X,
  User,
  LogOut,
  ChevronDown,
  LayoutDashboard,
  Stethoscope
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useEmergency } from '../../context/EmergencyContext';
import './Navbar.css';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const { user, isAuthenticated, logout, switchDemoAccount } = useAuth();
  const { triggerEmergencyCountdown } = useEmergency();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setProfileDropdownOpen(false);
    navigate('/');
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Medicines', path: '/medicines', icon: Pill },
    { name: 'Find Doctors', path: '/doctors', icon: Stethoscope },
    { name: 'Medical Vault', path: '/vault', icon: FolderHeart },
    { name: 'Blood Donors', path: '/blood-donors', icon: Droplet },
    { name: 'Diagnostics', path: '/diagnostics', icon: FlaskConical },
    { name: 'Reminders', path: '/reminders', icon: Bell }
  ];

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Brand Logo */}
        <Link to="/" className="brand-logo" onClick={() => setMobileMenuOpen(false)}>
          <div className="brand-icon-wrapper">
            <Activity className="brand-pulse-icon" size={24} />
          </div>
          <div className="brand-text">
            <span className="brand-name">Med<span className="brand-accent">Life</span></span>
            <span className="brand-tagline">SMART ECOSYSTEM</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Action Controls & Emergency Button */}
        <div className="navbar-actions">
          {/* Quick SOS Trigger in Header */}
          <button
            type="button"
            className="emergency-nav-btn"
            onClick={triggerEmergencyCountdown}
            title="Emergency SOS: Press to trigger emergency alert"
          >
            <ShieldAlert size={18} className="emergency-icon-pulse" />
            <span className="emergency-btn-text">SOS</span>
          </button>

          {isAuthenticated ? (
            <div className="user-profile-menu">
              <button
                type="button"
                className="profile-trigger-btn"
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                aria-expanded={profileDropdownOpen}
              >
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="user-nav-avatar"
                />
                <div className="user-nav-meta">
                  <span className="user-nav-name">{user.name.split(' ')[0]}</span>
                  <span className="user-nav-role">
                    {user.role === 'doctor' ? 'Doctor Portal' : 'Patient'}
                  </span>
                </div>
                <ChevronDown size={14} className={`dropdown-chevron ${profileDropdownOpen ? 'rotate' : ''}`} />
              </button>

              {profileDropdownOpen && (
                <div className="profile-dropdown-panel glass-panel">
                  <div className="dropdown-header">
                    <p className="dropdown-user-name">{user.name}</p>
                    <p className="dropdown-user-email">{user.email}</p>
                    <span className={`role-badge ${user.role}`}>
                      {user.role === 'doctor' ? 'Verified Clinician' : 'Verified Patient'}
                    </span>
                  </div>

                  <div className="dropdown-divider" />

                  <Link
                    to={user.role === 'doctor' ? '/doctor-portal' : '/dashboard'}
                    className="dropdown-item"
                    onClick={() => setProfileDropdownOpen(false)}
                  >
                    <LayoutDashboard size={16} />
                    <span>{user.role === 'doctor' ? 'Doctor Dashboard' : 'Patient Dashboard'}</span>
                  </Link>

                  <Link
                    to="/emergency"
                    className="dropdown-item"
                    onClick={() => setProfileDropdownOpen(false)}
                  >
                    <ShieldAlert size={16} className="text-emergency" />
                    <span>Emergency SOS Center</span>
                  </Link>

                  <div className="dropdown-demo-switch">
                    <p className="demo-switch-title">Switch Demo Persona:</p>
                    <div className="demo-btn-group">
                      <button
                        type="button"
                        className={`demo-role-btn ${user.role === 'patient' ? 'active' : ''}`}
                        onClick={() => switchDemoAccount('patient')}
                      >
                        Patient
                      </button>
                      <button
                        type="button"
                        className={`demo-role-btn ${user.role === 'doctor' ? 'active' : ''}`}
                        onClick={() => switchDemoAccount('doctor')}
                      >
                        Doctor
                      </button>
                    </div>
                  </div>

                  <div className="dropdown-divider" />

                  <button type="button" className="dropdown-item logout" onClick={handleLogout}>
                    <LogOut size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-nav-buttons">
              <Link to="/login" className="login-link">
                Sign In
              </Link>
              <Link to="/register" className="btn-get-started">
                Get Started
              </Link>
            </div>
          )}

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            className="mobile-hamburger-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer glass-panel-elevated">
          <nav className="mobile-nav-list">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.icon && <item.icon size={18} />}
                <span>{item.name}</span>
              </NavLink>
            ))}

            <div className="mobile-drawer-divider" />

            {isAuthenticated ? (
              <>
                <Link
                  to={user.role === 'doctor' ? '/doctor-portal' : '/dashboard'}
                  className="mobile-nav-link special"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <LayoutDashboard size={18} />
                  <span>Dashboard ({user.role})</span>
                </Link>
                <Link
                  to="/emergency"
                  className="mobile-nav-link emergency-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <ShieldAlert size={18} />
                  <span>Emergency SOS Settings</span>
                </Link>
                <button
                  type="button"
                  className="mobile-nav-link logout"
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="mobile-auth-actions">
                <Link
                  to="/login"
                  className="mobile-btn-outline"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="mobile-btn-filled"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Get Started Free
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};
