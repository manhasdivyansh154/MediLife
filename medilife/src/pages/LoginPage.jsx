import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity, Mail, Lock, Eye, EyeOff, User, Stethoscope, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { TextInput } from '../components/common/Forms/TextInput';
import { validateEmail, validatePassword } from '../utils/validation';
import './Auth.css';

export const LoginPage = () => {
  const [role, setRole] = useState('patient'); // 'patient' or 'doctor'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [emailError, setEmailError] = useState(null);
  const [passwordError, setPasswordError] = useState(null);

  const { login, isLoading, DEMO_PATIENT, DEMO_DOCTOR } = useAuth();
  const { showSuccess, showError } = useToast();
  const navigate = useNavigate();

  // 1-Click quick demo credentials
  const fillDemoCredentials = (targetRole) => {
    setRole(targetRole);
    if (targetRole === 'doctor') {
      setEmail(DEMO_DOCTOR.email);
      setPassword('Doctor@1234');
    } else {
      setEmail(DEMO_PATIENT.email);
      setPassword('Patient@1234');
    }
    setEmailError(null);
    setPasswordError(null);
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const emErr = validateEmail(email);
    const pwErr = validatePassword(password);

    if (emErr || pwErr) {
      setEmailError(emErr);
      setPasswordError(pwErr);
      return;
    }

    try {
      const res = await login(email, password, role);
      if (res.success) {
        showSuccess(`Welcome back, ${res.user.name}!`);
        if (res.user.role === 'doctor') {
          navigate('/doctor-portal');
        } else {
          navigate('/dashboard');
        }
      }
    } catch (err) {
      showError('Authentication failed. Please verify your credentials.');
    }
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card glass-panel">
        <div className="auth-header">
          <div className="auth-logo-icon">
            <Activity size={28} />
          </div>
          <h1 className="auth-title">Welcome to MedLife</h1>
          <p className="auth-subtitle">Sign in to access your unified healthcare ecosystem</p>
        </div>

        {/* 1-Click Demo Quick Fill Box */}
        <div className="demo-accounts-box">
          <div className="demo-accounts-title">
            <Sparkles size={14} /> Quick Demo Access (1-Click)
          </div>
          <div className="demo-accounts-buttons">
            <button
              type="button"
              className="btn-demo-quick-login"
              onClick={() => fillDemoCredentials('patient')}
            >
              Demo Patient (Aryan)
            </button>
            <button
              type="button"
              className="btn-demo-quick-login"
              onClick={() => fillDemoCredentials('doctor')}
            >
              Demo Doctor (Dr. Arvind)
            </button>
          </div>
        </div>

        {/* Role Toggle Tabs */}
        <div className="auth-role-tabs">
          <button
            type="button"
            className={`role-tab-btn ${role === 'patient' ? 'active patient' : ''}`}
            onClick={() => setRole('patient')}
          >
            <User size={16} />
            <span>Patient Sign In</span>
          </button>
          <button
            type="button"
            className={`role-tab-btn ${role === 'doctor' ? 'active doctor' : ''}`}
            onClick={() => setRole('doctor')}
          >
            <Stethoscope size={16} />
            <span>Doctor Sign In</span>
          </button>
        </div>

        <form onSubmit={handleLogin}>
          <TextInput
            label="Email Address"
            type="email"
            placeholder={role === 'doctor' ? 'doctor@medlife.demo' : 'patient@medlife.demo'}
            icon={Mail}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailError(null);
            }}
            error={emailError}
            required
          />

          <TextInput
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••••••"
            icon={Lock}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setPasswordError(null);
            }}
            error={passwordError}
            suffixAction={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
            required
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '-4px', marginBottom: '1rem', fontSize: '0.82rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', color: 'var(--text-secondary)' }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ accentColor: 'var(--accent-mint)' }}
              />
              <span>Remember me</span>
            </label>
            <span style={{ color: 'var(--text-muted)', cursor: 'pointer' }}>Forgot password?</span>
          </div>

          <button type="submit" className="auth-submit-btn" disabled={isLoading}>
            {isLoading ? 'Verifying Credentials...' : `Sign In as ${role === 'doctor' ? 'Doctor' : 'Patient'}`}
          </button>
        </form>

        <p className="auth-footer-prompt">
          Don't have an account yet? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
};
