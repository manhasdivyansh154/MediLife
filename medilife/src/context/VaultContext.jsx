import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockVaultRecords } from '../data/mockVaultRecords';

const VaultContext = createContext(null);

export const VaultProvider = ({ children }) => {
  const [records, setRecords] = useState(() => {
    try {
      const saved = localStorage.getItem('medlife_vault_records');
      return saved ? JSON.parse(saved) : mockVaultRecords;
    } catch {
      return mockVaultRecords;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('medlife_vault_records', JSON.stringify(records));
    } catch (e) {
      console.warn('localStorage error', e);
    }
  }, [records]);

  const addRecord = (newRecord) => {
    const record = {
      ...newRecord,
      id: `rec-${Date.now()}`,
      accessLog: [
        {
          timestamp: new Date().toLocaleString(),
          user: newRecord.uploadedBy || 'Patient (You)',
          action: 'Uploaded Document'
        }
      ]
    };
    setRecords((prev) => [record, ...prev]);
    return record;
  };

  const updateRecord = (id, updatedFields) => {
    setRecords((prev) =>
      prev.map((rec) => {
        if (rec.id === id) {
          return {
            ...rec,
            ...updatedFields,
            accessLog: [
              ...(rec.accessLog || []),
              {
                timestamp: new Date().toLocaleString(),
                user: 'Patient (You)',
                action: 'Updated Details'
              }
            ]
          };
        }
        return rec;
      })
    );
  };

  const deleteRecord = (id) => {
    setRecords((prev) => prev.filter((rec) => rec.id !== id));
  };

  return (
    <VaultContext.Provider
      value={{
        records,
        addRecord,
        updateRecord,
        deleteRecord
      }}
    >
      {children}
    </VaultContext.Provider>
  );
};

export const useVault = () => {
  const context = useContext(VaultContext);
  if (!context) {
    throw new Error('useVault must be used within a VaultProvider');
  }
  return context;
};
