
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const EmergencyContext = createContext(null);

const DEFAULT_CONTACTS = [
  {
    id: 'em-01',
    name: 'Parvin kumar choudhary',
    phone: '+91 9877486768 ',
    relationship: 'Brother',
    priority: 'Primary',
    isPrimary: true
  },
  {
    id: 'em-02',
    name: 'Sunita Sharma',
    phone: '+91 98202 33445',
    relationship: 'Mother',
    priority: 'Secondary',
    isPrimary: false
  },
  {
    id: 'em-03',
    name: 'Dr. Siddharth Kulkarni',
    phone: '+91 97405 91828',
    relationship: 'Family Physician',
    priority: 'Medical',
    isPrimary: false
  }
];

const DEFAULT_MESSAGE = "EMERGENCY ALERT: I may need immediate assistance. Please contact me as soon as possible. My approximate coordinates are: 19.0760° N, 72.8777° E (Mumbai).";

export const EmergencyProvider = ({ children }) => {
  const [contacts, setContacts] = useState(() => {
    try {
      const saved = localStorage.getItem('medlife_emergency_contacts');
      return saved ? JSON.parse(saved) : DEFAULT_CONTACTS;
    } catch {
      return DEFAULT_CONTACTS;
    }
  });

  const [emergencyMessage, setEmergencyMessage] = useState(() => {
    try {
      const saved = localStorage.getItem('medlife_emergency_msg');
      return saved || DEFAULT_MESSAGE;
    } catch {
      return DEFAULT_MESSAGE;
    }
  });

  const [shareLocation, setShareLocation] = useState(true);
  const [drillMode, setDrillMode] = useState(false); // Safe test drill mode

  // Emergency countdown modal trigger
  const [isCountdownActive, setIsCountdownActive] = useState(false);
  const [countdownSeconds, setCountdownSeconds] = useState(5);
  const [alertDispatched, setAlertDispatched] = useState(false);
  const [dispatchedData, setDispatchedData] = useState(null);

  // Activation audit logs
  const [alertLogs, setAlertLogs] = useState(() => {
    try {
      const saved = localStorage.getItem('medlife_emergency_logs');
      return saved ? JSON.parse(saved) : [
        {
          id: 'log-01',
          timestamp: '2024-09-10 14:22:10',
          mode: 'Safe Test Drill',
          contactsNotified: 3,
          status: 'Simulated Delivery Success',
          locationAttached: true
        }
      ];
    } catch {
      return [];
    }
  });

  // Save changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('medlife_emergency_contacts', JSON.stringify(contacts));
      localStorage.setItem('medlife_emergency_msg', emergencyMessage);
      localStorage.setItem('medlife_emergency_logs', JSON.stringify(alertLogs));
    } catch (e) {
      console.warn('localStorage error', e);
    }
  }, [contacts, emergencyMessage, alertLogs]);

  // Add contact (Max 4 contacts as per requirements)
  const addContact = (contact) => {
    if (contacts.length >= 4) {
      return { success: false, error: 'Maximum 4 emergency contacts allowed.' };
    }
    const newContact = {
      ...contact,
      id: `em-${Date.now()}`,
      isPrimary: contacts.length === 0 ? true : !!contact.isPrimary
    };
    if (newContact.isPrimary) {
      setContacts((prev) => prev.map((c) => ({ ...c, isPrimary: false })).concat(newContact));
    } else {
      setContacts((prev) => [...prev, newContact]);
    }
    return { success: true };
  };

  const updateContact = (id, updated) => {
    setContacts((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          return { ...c, ...updated };
        }
        if (updated.isPrimary) {
          return { ...c, isPrimary: false };
        }
        return c;
      })
    );
  };

  const deleteContact = (id) => {
    setContacts((prev) => {
      const filtered = prev.filter((c) => c.id !== id);
      if (filtered.length > 0 && !filtered.some((c) => c.isPrimary)) {
        filtered[0].isPrimary = true;
      }
      return filtered;
    });
  };

  const setPrimaryContact = (id) => {
    setContacts((prev) =>
      prev.map((c) => ({ ...c, isPrimary: c.id === id }))
    );
  };

  // Trigger Countdown Flow
  const triggerEmergencyCountdown = useCallback(() => {
    setCountdownSeconds(5);
    setIsCountdownActive(true);
    setAlertDispatched(false);
  }, []);

  const cancelEmergencyCountdown = useCallback(() => {
    setIsCountdownActive(false);
    setCountdownSeconds(5);
  }, []);

  // Dispatch mock alert
  const executeEmergencyDispatch = useCallback((isDrill = false) => {
    setIsCountdownActive(false);
    setAlertDispatched(true);

    const now = new Date();
    const timestamp = now.toLocaleDateString() + ' ' + now.toLocaleTimeString();

    const dispatchInfo = {
      id: `sos-${Date.now()}`,
      timestamp,
      mode: isDrill ? 'Safety Practice Drill' : 'CRITICAL EMERGENCY SOS',
      message: emergencyMessage,
      locationAttached: shareLocation,
      contacts: contacts.map((c) => ({
        name: c.name,
        phone: c.phone,
        status: 'Sent (Mock SMS API Delivered)'
      }))
    };

    setDispatchedData(dispatchInfo);

    setAlertLogs((prev) => [
      {
        id: dispatchInfo.id,
        timestamp,
        mode: dispatchInfo.mode,
        contactsNotified: contacts.length,
        status: isDrill ? 'Drill Completed' : 'Simulated Delivery Success',
        locationAttached: shareLocation
      },
      ...prev
    ]);
  }, [contacts, emergencyMessage, shareLocation]);

  return (
    <EmergencyContext.Provider
      value={{
        contacts,
        addContact,
        updateContact,
        deleteContact,
        setPrimaryContact,
        emergencyMessage,
        setEmergencyMessage,
        shareLocation,
        setShareLocation,
        drillMode,
        setDrillMode,
        isCountdownActive,
        countdownSeconds,
        setCountdownSeconds,
        alertDispatched,
        setAlertDispatched,
        dispatchedData,
        triggerEmergencyCountdown,
        cancelEmergencyCountdown,
        executeEmergencyDispatch,
        alertLogs
      }}
    >
      {children}
    </EmergencyContext.Provider>
  );
};

export const useEmergency = () => {
  const context = useContext(EmergencyContext);
  if (!context) {
    throw new Error('useEmergency must be used within an EmergencyProvider');
  }
  return context;
};
