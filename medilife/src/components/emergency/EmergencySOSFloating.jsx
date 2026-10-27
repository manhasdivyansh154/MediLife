import React from 'react';

import { ShieldAlert, Radio } from 'lucide-react';
import { useEmergency } from '../../context/EmergencyContext';
import { useTripleClick } from '../../hooks/useTripleClick';
import { Link } from 'react-router-dom';
import './emergency.css';

export const EmergencySOSFloating = () => {
  const { triggerEmergencyCountdown, isCountdownActive } = useEmergency();

  // Wire up the triple click/tap detector hook across the application
  useTripleClick(() => {
    triggerEmergencyCountdown();
  }, { interval: 900, enabled: !isCountdownActive });

  return (
    <div className="emergency-floating-container">
      <div className="sos-tooltip-wrapper">
        <span className="sos-shortcut-hint">
          <strong>Triple-Click Anywhere</strong> or <kbd>Ctrl+Alt+E</kbd>
        </span>
      </div>

      <button
        type="button"
        className="sos-floating-trigger"
        onClick={triggerEmergencyCountdown}
        title="Immediate Emergency SOS Alert"
        aria-label="Trigger Emergency SOS"
      >
        <div className="sos-glow-ring" />
        <div className="sos-inner-btn">
          <ShieldAlert size={26} className="sos-floating-icon" />
          <span className="sos-floating-text">SOS</span>
        </div>
      </button>
    </div>
  );
};
