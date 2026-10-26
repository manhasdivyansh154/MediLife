import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const DEMO_PATIENT = {
  id: 'usr-pat-01',
  role: 'patient',
  name: 'Aryan Sharma',
  email: 'patient@medlife.demo',
  phone: '+91 98201 44581',
  dob: '2004-05-14',
  gender: 'Male',
  city: 'Mumbai',
  bloodGroup: 'O+',
  allergies: ['Penicillin', 'Sulfonamides'],
  emergencyContactCount: 3,
  avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80'
};

const DEMO_DOCTOR = {
  id: 'usr-doc-01',
  role: 'doctor',
  name: 'Dr. Arvind Swaminathan',
  email: 'doctor@medlife.demo',
  phone: '+91 98200 99881',
  specialization: 'Cardiology',
  qualifications: 'MBBS, MD, DM (Cardiology), FACC',
  regNumber: 'MCI-48291-MH',
  experienceYears: 16,
  city: 'Mumbai',
  hospital: 'Apex Heart & Vascular Institute',
  isVerified: true,
  avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&auto=format&fit=crop&q=80'
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('medlife_user');
      return saved ? JSON.parse(saved) : DEMO_PATIENT; // Default logged in as demo patient for seamless showcase
    } catch {
      return DEMO_PATIENT;
    }
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('medlife_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('medlife_user');
      }
    } catch (e) {
      console.warn('localStorage access failed', e);
    }
  }, [user]);

  // Login handler with role detection
  const login = async (email, password, roleHint = 'patient') => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600)); // Simulate realistic network latency

    if (email.toLowerCase().includes('doctor') || roleHint === 'doctor') {
      const loggedUser = {
        ...DEMO_DOCTOR,
        email: email || DEMO_DOCTOR.email
      };
      setUser(loggedUser);
      setIsLoading(false);
      return { success: true, user: loggedUser };
    }

    const loggedUser = {
      ...DEMO_PATIENT,
      email: email || DEMO_PATIENT.email
    };
    setUser(loggedUser);
    setIsLoading(false);
    return { success: true, user: loggedUser };
  };

  // Quick switch for demo testing
  const switchDemoAccount = (role) => {
    if (role === 'doctor') {
      setUser(DEMO_DOCTOR);
    } else {
      setUser(DEMO_PATIENT);
    }
  };

  // Patient Registration
  const registerPatient = async (patientData) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 700));

    const newUser = {
      id: `usr-pat-${Date.now()}`,
      role: 'patient',
      name: patientData.fullName,
      email: patientData.email,
      phone: patientData.phone,
      dob: patientData.dob,
      gender: patientData.gender || 'Not Specified',
      city: patientData.city,
      bloodGroup: patientData.bloodGroup || 'Not Specified',
      allergies: [],
      emergencyContactCount: 0,
      avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(patientData.fullName)}`
    };

    setUser(newUser);
    setIsLoading(false);
    return { success: true, user: newUser };
  };

  // Doctor Registration
  const registerDoctor = async (doctorData) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 700));

    const newDoctor = {
      id: `usr-doc-${Date.now()}`,
      role: 'doctor',
      name: doctorData.fullName.startsWith('Dr.') ? doctorData.fullName : `Dr. ${doctorData.fullName}`,
      email: doctorData.email,
      phone: doctorData.phone,
      specialization: doctorData.specialization,
      qualifications: doctorData.qualifications,
      regNumber: doctorData.regNumber,
      experienceYears: Number(doctorData.experienceYears) || 1,
      city: doctorData.city,
      hospital: doctorData.hospital || 'Private Practice / General Clinic',
      isVerified: false, // Verification required banner
      avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(doctorData.fullName)}`
    };

    setUser(newDoctor);
    setIsLoading(false);
    return { success: true, user: newDoctor };
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (data) => {
    setUser((prev) => ({ ...prev, ...data }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role || null,
        isAuthenticated: !!user,
        isLoading,
        login,
        registerPatient,
        registerDoctor,
        logout,
        switchDemoAccount,
        updateProfile,
        DEMO_PATIENT,
        DEMO_DOCTOR
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
