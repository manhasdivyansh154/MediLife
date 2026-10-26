import React, { useEffect, useState } from 'react';
import { ShieldAlert, X, AlertTriangle, Send, CheckCircle2, MapPin, PhoneCall } from 'lucide-react';
import { useEmergency } from '../../context/EmergencyContext';
import { useToast } from '../../context/ToastContext';
import confetti from 'canvas-confetti';
import './emergency.css';

export const EmergencyCountdownModal = () => {
  const {
    isCountdownActive,
    countdownSeconds,
    setCountdownSeconds,
    cancelEmergencyCountdown,
    executeEmergencyDispatch,
    alertDispatched,
    setAlertDispatched,
    dispatchedData,
    contacts,
    emergencyMessage,
    shareLocation,
    drillMode,
    setDrillMode
  } = useEmergency();

  const { showWarning, showSuccess } = useToast();

  useEffect(() => {
    let timer;
    if (isCountdownActive && countdownSeconds > 0) {
      timer = setInterval(() => {
        setCountdownSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            executeEmergencyDispatch(drillMode);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isCountdownActive, countdownSeconds, setCountdownSeconds, executeEmergencyDispatch, drillMode]);

  if (!isCountdownActive && !alertDispatched) return null;

  const handleCancel = () => {
    cancelEmergencyCountdown();
    showSuccess("Emergency countdown cancelled safely. No alerts dispatched.");
  };

  const handleImmediateSend = () => {
    executeEmergencyDispatch(drillMode);
    if (drillMode) {
      confetti({ particleCount: 50, spread: 60 });
    }
  };

  const handleCloseDispatched = () => {
    setAlertDispatched(false);
  };

  return (
    <div className="emergency-modal-backdrop" role="dialog" aria-modal="true">
      {isCountdownActive && (
        <div className="emergency-countdown-card glass-panel-elevated">
          {/* Header */}
          <div className="countdown-header">
            <div className="countdown-alert-icon">
              <ShieldAlert size={36} className="emergency-pulsing-icon" />
            </div>
            <h2 className="countdown-title">
              {drillMode ? "EMERGENCY DRILL TRIGGERED" : "EMERGENCY SOS ACTIVATED"}
            </h2>
            <p className="countdown-subtitle">
              Dispatching priority alerts to your designated emergency contacts in:
            </p>
          </div>

          {/* Large Countdown Circle */}
          <div className="countdown-number-wrapper">
            <span className="countdown-big-digit">{countdownSeconds}</span>
            <span className="countdown-unit">SECONDS</span>
          </div>

          {/* Drill Toggle */}
          <div className="drill-toggle-banner">
            <label className="drill-toggle-label">
              <input
                type="checkbox"
                checked={drillMode}
                onChange={(e) => setDrillMode(e.target.checked)}
              />
              <span>Test Drill Mode (Simulates delivery safely without real alert escalation)</span>
            </label>
          </div>

          {/* Target Contacts Preview */}
          <div className="countdown-contacts-preview">
            <h4 className="preview-label">Alert Recipients ({contacts.length}):</h4>
            <div className="recipients-list">
              {contacts.map((c) => (
                <div key={c.id} className="recipient-chip">
                  <span className="chip-name">{c.name}</span>
                  <span className="chip-rel">({c.relationship})</span>
                </div>
              ))}
            </div>
          </div>

          {/* Message Preview */}
          <div className="countdown-msg-box">
            <div className="msg-box-header">
              <span className="msg-preview-tag">Message Payload:</span>
              {shareLocation && (
                <span className="location-attached-tag">
                  <MapPin size={12} /> GPS Included
                </span>
              )}
            </div>
            <p className="msg-preview-text">"{emergencyMessage}"</p>
          </div>

          {/* Actions */}
          <div className="countdown-actions">
            <button
              type="button"
              className="btn-cancel-emergency"
              onClick={handleCancel}
              autoFocus
            >
              <X size={20} />
              <span>I AM SAFE — CANCEL ALERT</span>
            </button>
            <button
              type="button"
              className="btn-dispatch-now"
              onClick={handleImmediateSend}
            >
              <Send size={16} />
              <span>Send Now Without Waiting</span>
            </button>
          </div>

          <div className="emergency-official-notice">
            <AlertTriangle size={14} className="notice-icon" />
            <span>If in immediate life danger, call official national ambulance (102 / 108) or 112 directly.</span>
          </div>
        </div>
      )}

      {/* Dispatched Confirmation Screen */}
      {alertDispatched && dispatchedData && (
        <div className="emergency-dispatched-card glass-panel-elevated">
          <div className="dispatched-header">
            <div className="dispatched-icon-wrap">
              <CheckCircle2 size={38} className="text-mint" />
            </div>
            <h2 className="dispatched-title">
              {dispatchedData.mode === 'Safety Practice Drill'
                ? "Emergency Drill Complete!"
                : "SOS Alerts Dispatched!"}
            </h2>
            <p className="dispatched-timestamp">
              Timestamp: {dispatchedData.timestamp}
            </p>
          </div>

          <div className="dispatched-body">
            <div className="dispatched-status-box">
              <p className="simulation-notice">
                {dispatchedData.mode === 'Safety Practice Drill'
                  ? "Practice drill successful. In a live emergency, our cloud SMS gateway initiates instant multi-carrier broadcast and emergency webhook notifications."
                  : "SIMULATION NOTICE: Demonstration alert successfully logged and triggered. In production, SMS is dispatched via Twilio / Fast2SMS backend."}
              </p>
            </div>

            <h4 className="recipients-heading">Recipients Notified:</h4>
            <div className="dispatched-recipients-list">
              {dispatchedData.contacts.map((contact, idx) => (
                <div key={idx} className="dispatched-row">
                  <div className="contact-info">
                    <span className="contact-name">{contact.name}</span>
                    <span className="contact-phone">{contact.phone}</span>
                  </div>
                  <span className="delivery-status-badge">
                    <CheckCircle2 size={12} /> {contact.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="direct-call-box">
              <p className="direct-call-title">Need direct phone assistance?</p>
              <div className="direct-call-buttons">
                <a href="tel:112" className="btn-call-emergency">
                  <PhoneCall size={16} /> Call Emergency (112)
                </a>
                <a href="tel:108" className="btn-call-ambulance">
                  <PhoneCall size={16} /> Call Ambulance (108)
                </a>
              </div>
            </div>
          </div>

          <div className="dispatched-footer">
            <button
              type="button"
              className="btn-close-dispatched"
              onClick={handleCloseDispatched}
            >
              Acknowledge & Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
