import React from 'react';
import { X, Download, ShieldCheck, FileText, Calendar, Building, Clock, Eye } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import './vault.css';

export const RecordPreviewModal = ({ record, isOpen, onClose }) => {
  const { showSuccess } = useToast();

  if (!isOpen || !record) return null;

  const handleDownload = () => {
    showSuccess(`Initiated download for "${record.fileName}"`);
    // Simulated demo download
    const link = document.createElement('a');
    link.href = record.previewUrl || '#';
    link.download = record.fileName;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const isImage = record.fileType?.includes('image') || record.fileName?.endsWith('.png') || record.fileName?.endsWith('.jpg');

  return (
    <div className="medicine-modal-backdrop" role="dialog" aria-modal="true">
      <div className="preview-modal-card glass-panel-elevated">
        <button type="button" className="modal-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        <span className="record-category-badge">{record.category}</span>
        <h2 style={{ fontSize: '1.4rem', margin: '8px 0 4px', color: 'var(--text-primary)' }}>
          {record.title}
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--accent-violet)', marginBottom: '1rem' }}>
          Issued by: <strong>{record.doctorOrLab}</strong> • Date: {record.recordDate}
        </p>

        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1rem' }}>
          {record.description}
        </p>

        {/* Visual Document Preview */}
        <div className="preview-file-image-container">
          {isImage ? (
            <img src={record.previewUrl} alt={record.title} />
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <FileText size={48} color="var(--accent-mint)" style={{ margin: '0 auto 8px' }} />
              <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 600 }}>{record.fileName}</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Encrypted Clinical PDF ({record.fileSize})</p>
            </div>
          )}
        </div>

        {/* Security & Access Audit History (Section 7 requirement: "Include a record-access history interface as a demonstration of the intended security model") */}
        <div className="audit-history-box">
          <h4 className="audit-history-title">Security & Audit Access Trail</h4>
          <div className="audit-logs-list">
            {(record.accessLog || [
              { timestamp: '2024-10-18 11:45 AM', user: 'Primary Clinician', action: 'Uploaded to Vault' },
              { timestamp: 'Just now', user: 'Patient (You)', action: 'Accessed Full Preview' }
            ]).map((log, idx) => (
              <div key={idx} className="audit-log-item">
                <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{log.user}: {log.action}</span>
                <span style={{ color: 'var(--text-muted)' }}>{log.timestamp}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            File: {record.fileName} ({record.fileSize})
          </span>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Close
            </button>
            <button type="button" className="btn-upload-record" onClick={handleDownload}>
              <Download size={16} />
              <span>Download Copy</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
