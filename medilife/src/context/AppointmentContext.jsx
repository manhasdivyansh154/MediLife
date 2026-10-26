import React, { createContext, useContext, useState, useEffect } from 'react';

const AppointmentContext = createContext(null);

const DEFAULT_APPOINTMENTS = [
  {
    id: 'apt-7821',
    doctorId: 'doc-01',
    doctorName: 'Dr. Arvind Swaminathan',
    doctorSpecialty: 'Cardiology',
    doctorAvatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&auto=format&fit=crop&q=80',
    hospital: 'Apex Heart & Vascular Institute, Bandra',
    date: '2024-10-28',
    time: '10:00 AM',
    mode: 'Video Consultation',
    fee: 1200,
    patientName: 'Aryan Sharma',
    patientPhone: '+91 98201 44581',
    patientEmail: 'patient@medlife.demo',
    symptoms: 'Follow-up consultation after cholesterol routine test and blood pressure check.',
    status: 'upcoming' // upcoming | completed | cancelled
  },
  {
    id: 'apt-6402',
    doctorId: 'doc-03',
    doctorName: 'Dr. Siddharth Kulkarni',
    doctorSpecialty: 'General Medicine',
    doctorAvatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=300&auto=format&fit=crop&q=80',
    hospital: 'CloudNine Health Hub, Indiranagar',
    date: '2024-09-12',
    time: '04:00 PM',
    mode: 'In-Clinic Visit',
    fee: 700,
    patientName: 'Aryan Sharma',
    patientPhone: '+91 98201 44581',
    patientEmail: 'patient@medlife.demo',
    symptoms: 'Mild seasonal allergies and throat irritation.',
    status: 'completed'
  }
];

export const AppointmentProvider = ({ children }) => {
  const [appointments, setAppointments] = useState(() => {
    try {
      const saved = localStorage.getItem('medlife_appointments');
      return saved ? JSON.parse(saved) : DEFAULT_APPOINTMENTS;
    } catch {
      return DEFAULT_APPOINTMENTS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('medlife_appointments', JSON.stringify(appointments));
    } catch (e) {
      console.warn('localStorage error', e);
    }
  }, [appointments]);

  // Book appointment with duplicate slot validation
  const bookAppointment = (appointmentData) => {
    // Check if slot already booked with the same doctor
    const isSlotConflict = appointments.some(
      (a) =>
        a.doctorId === appointmentData.doctorId &&
        a.date === appointmentData.date &&
        a.time === appointmentData.time &&
        a.status === 'upcoming'
    );

    if (isSlotConflict) {
      return {
        success: false,
        error: 'This slot was just taken. Please choose another available time.'
      };
    }

    const newAppointment = {
      ...appointmentData,
      id: `apt-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'upcoming',
      bookedAt: new Date().toISOString()
    };

    setAppointments((prev) => [newAppointment, ...prev]);
    return { success: true, appointment: newAppointment };
  };

  const cancelAppointment = (id, reason = 'Cancelled by patient') => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'cancelled', cancellationReason: reason } : a))
    );
  };

  const rescheduleAppointment = (id, newDate, newTime) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, date: newDate, time: newTime } : a))
    );
  };

  return (
    <AppointmentContext.Provider
      value={{
        appointments,
        bookAppointment,
        cancelAppointment,
        rescheduleAppointment
      }}
    >
      {children}
    </AppointmentContext.Provider>
  );
};

export const useAppointments = () => {
  const context = useContext(AppointmentContext);
  if (!context) {
    throw new Error('useAppointments must be used within an AppointmentProvider');
  }
  return context;
};
