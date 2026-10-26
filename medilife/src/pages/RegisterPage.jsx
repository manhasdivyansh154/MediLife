import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity, User, Stethoscope, Lock, Mail, Phone, Eye, EyeOff, ShieldCheck, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { TextInput } from '../components/common/Forms/TextInput';
import { SelectInput } from '../components/common/Forms/SelectInput';
import { validateEmail, validatePhone, validatePassword, getPasswordStrength } from '../utils/validation';
import { DOCTOR_SPECIALTIES, CITIES } from '../data/mockDoctors';
import { BLOOD_GROUPS } from '../data/mockDonors';
import confetti from 'canvas-confetti';
import './Auth.css';

export const RegisterPage = () => {
  const [role, setRole] = useState('patient'); // 'patient' or 'doctor'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Mumbai');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Patient specific
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('Prefer not to specify');
  const [bloodGroup, setBloodGroup] = useState('O+');

  // Doctor specific
  const [specialization, setSpecialization] = useState('Cardiology');
  const [qualifications, setQualifications] = useState('');
  const [regNumber, setRegNumber] = useState('');
  const [experienceYears, setExperienceYears] = useState('5');

  // Errors
  const [errors, setErrors] = useState({});

  const { registerPatient, registerDoctor, isLoading } = useAuth();
  const { showSuccess, showError } = useToast();
  const navigate = useNavigate();

  const passwordStrength = getPasswordStrength(password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!fullName.trim()) newErrors.fullName = 'Full name is required';
    const emErr = validateEmail(email);
    if (emErr) newErrors.email = emErr;
    const phErr = validatePhone(phone);
    if (phErr) newErrors.phone = phErr;
    const pwErr = validatePassword(password);
    if (pwErr) newErrors.password = pwErr;

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (role === 'doctor') {
      if (!regNumber.trim()) newErrors.regNumber = 'Medical registration number is mandatory';
      if (!qualifications.trim()) newErrors.qualifications = 'Please specify degrees (e.g. MBBS, MD)';
    }

    if (!agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the Terms & Privacy Manifesto';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showError('Please address the highlighted form errors.');
      return;
    }

    setErrors({});

    try {
      if (role === 'doctor') {
        const res = await registerDoctor({
          fullName,
          email,
          phone,
          specialization,
          qualifications,
          regNumber,
          experienceYears,
          city
        });
        showSuccess(`Welcome Dr. ${fullName}! Doctor profile registered (Verification status: Pending Review)`);
        confetti({ particleCount: 50, spread: 60 });
        navigate('/doctor-portal');
      } else {
        const res = await registerPatient({
          fullName,
          email,
          phone,
          dob,
          gender,
          city,
          bloodGroup
        });
        showSuccess(`Welcome to MedLife, ${fullName}! Your personal vault is ready.`);
        confetti({ particleCount: 50, spread: 60 });
        navigate('/dashboard');
      }
    } catch (err) {
      showError('Registration failed. Please try again.');
    }
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card glass-panel" style={{ maxWidth: 620 }}>
        <div className="auth-header">
          <div className="auth-logo-icon">
            <Activity size={28} />
          </div>
          <h1 className="auth-title">Create MedLife Account</h1>
          <p className="auth-subtitle">Join the unified digital healthcare ecosystem</p>
        </div>

        {/* Role Toggle */}
        <div className="auth-role-tabs">
          <button
            type="button"
            className={`role-tab-btn ${role === 'patient' ? 'active patient' : ''}`}
            onClick={() => setRole('patient')}
          >
            <User size={16} />
            <span>Patient Portal</span>
          </button>
          <button
            type="button"
            className={`role-tab-btn ${role === 'doctor' ? 'active doctor' : ''}`}
            onClick={() => setRole('doctor')}
          >
            <Stethoscope size={16} />
            <span>Doctor Registration</span>
          </button>
        </div>

        {role === 'doctor' && (
          <div style={{ background: 'var(--accent-warning-subtle)', border: '1px solid rgba(255, 200, 87, 0.3)', padding: '10px 14px', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <span style={{ color: 'var(--accent-warning)', fontWeight: 700 }}>Verification Protocol:</span> Newly registered clinicians remain marked as <em>Pending Verification</em> until medical council registration license number is reviewed.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <TextInput
            label="Full Legal Name"
            placeholder={role === 'doctor' ? 'e.g. Dr. Ramesh Gupta' : 'e.g. Ananya Patel'}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            error={errors.fullName}
            required
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <TextInput
              label="Email Address"
              type="email"
              placeholder="name@domain.com"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              required
            />
            <TextInput
              label="Phone Number"
              placeholder="+91 98765 43210"
              icon={Phone}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              error={errors.phone}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <SelectInput
              label="City"
              options={CITIES.filter((c) => c !== 'All Cities')}
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
            />

            {role === 'patient' ? (
              <SelectInput
                label="Blood Group (Optional)"
                options={BLOOD_GROUPS.filter((g) => g !== 'All')}
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
              />
            ) : (
              <SelectInput
                label="Medical Specialization"
                options={DOCTOR_SPECIALTIES.filter((s) => s !== 'All Specialties')}
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                required
              />
            )}
          </div>

          {/* Patient Specific Fields */}
          {role === 'patient' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <TextInput
                label="Date of Birth"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
              />
              <SelectInput
                label="Gender Identity"
                options={['Male', 'Female', 'Non-Binary', 'Prefer not to specify']}
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              />
            </div>
          )}

          {/* Doctor Specific Fields */}
          {role === 'doctor' && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <TextInput
                  label="Medical Council Reg. Number"
                  placeholder="e.g. MCI-90821-MH"
                  value={regNumber}
                  onChange={(e) => setRegNumber(e.target.value)}
                  error={errors.regNumber}
                  required
                />
                <TextInput
                  label="Years of Clinical Experience"
                  type="number"
                  min="1"
                  max="50"
                  value={experienceYears}
                  onChange={(e) => setExperienceYears(e.target.value)}
                  required
                />
              </div>

              <TextInput
                label="Qualifications / Degrees"
                placeholder="e.g. MBBS, MD (Medicine), DM (Cardiology)"
                value={qualifications}
                onChange={(e) => setQualifications(e.target.value)}
                error={errors.qualifications}
                required
              />
            </>
          )}

          {/* Password & Confirm */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <TextInput
              label="Password"
              type={showPassword ? 'text' : 'password'}
              icon={Lock}
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              suffixAction={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
              required
            />
            <TextInput
              label="Confirm Password"
              type={showPassword ? 'text' : 'password'}
              icon={Lock}
              placeholder="••••••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={errors.confirmPassword}
              required
            />
          </div>

          {/* Password Strength Meter */}
          {password && (
            <div className="password-strength-meter">
              <div className="strength-bars-row">
                <div
                  className="strength-bar-cell"
                  style={{ background: passwordStrength.score >= 1 ? passwordStrength.color : undefined }}
                />
                <div
                  className="strength-bar-cell"
                  style={{ background: passwordStrength.score >= 2 ? passwordStrength.color : undefined }}
                />
                <div
                  className="strength-bar-cell"
                  style={{ background: passwordStrength.score >= 3 ? passwordStrength.color : undefined }}
                />
              </div>
              <div className="strength-meta-text">
                <span style={{ color: 'var(--text-muted)' }}>Password Complexity</span>
                <span style={{ color: passwordStrength.color, fontWeight: 600 }}>
                  {passwordStrength.label}
                </span>
              </div>
            </div>
          )}

          {/* Terms checkbox */}
          <div style={{ marginTop: '0.5rem', marginBottom: '1.25rem' }}>
            <label style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', cursor: 'pointer', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                style={{ accentColor: 'var(--accent-mint)', marginTop: '2px' }}
              />
              <span>
                I agree to MedLife's Terms of Clinical Service and acknowledge this is an educational prototype demonstration.
              </span>
            </label>
            {errors.agreeTerms && (
              <span className="form-error-text" style={{ marginTop: 4 }}>
                <AlertCircle size={12} /> {errors.agreeTerms}
              </span>
            )}
          </div>

          <button type="submit" className="auth-submit-btn" disabled={isLoading}>
            {isLoading ? 'Creating Profile...' : `Register as ${role === 'doctor' ? 'Clinician' : 'Patient'}`}
          </button>
        </form>

        <p className="auth-footer-prompt">
          Already have an account? <Link to="/login">Sign in here</Link>
        </p>
      </div>
    </div>
  );
};
