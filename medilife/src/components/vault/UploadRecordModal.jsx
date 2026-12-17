import React, { useState } from 'react';
import { X, UploadCloud, FileText, CheckCircle2 } from 'lucide-react';
import { RECORD_CATEGORIES } from '../../data/mockVaultRecords';
import { TextInput } from '../common/Forms/TextInput';
import { SelectInput } from '../common/Forms/SelectInput';
import { validateFile } from '../../utils/validation';
import { useToast } from '../../context/ToastContext';
import './vault.css';

export const UploadRecordModal = ({ isOpen, onClose, onUpload }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Prescriptions');
  const [doctorOrLab, setDoctorOrLab] = useState('');
  const [recordDate, setRecordDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileError, setFileError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { showSuccess, showError } = useToast();

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const err = validateFile(file, 5);
      if (err) {
        setFileError(err);
        setSelectedFile(null);
      } else {
        setFileError(null);
        setSelectedFile(file);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      showError('Please enter a descriptive document title');
      return;
    }
    if (!doctorOrLab.trim()) {
      showError('Please provide the clinician or laboratory source');
      return;
    }
    if (!selectedFile) {
      showError('Please select a PDF or image document');
      return;
    }

    setIsSubmitting(true);

    const newRecord = {
      title,
      category,
      doctorOrLab,
      recordDate,
      description: description || 'Clinical document added to patient vault.',
      fileName: selectedFile.name,
      fileSize: `${(selectedFile.size / 1024).toFixed(0)} KB`,
      fileType: selectedFile.type,
      previewUrl: URL.createObjectURL(selectedFile)
    };

    setTimeout(() => {
      onUpload(newRecord);
      setIsSubmitting(false);
      showSuccess('Medical document securely indexed in vault!');
      onClose();
    }, 600);
  };

  return (
    <div className="medicine-modal-backdrop" role="dialog" aria-modal="true">
      <div className="preview-modal-card glass-panel-elevated">
        <button type="button" className="modal-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        <h2 style={{ fontSize: '1.4rem', marginBottom: '4px' }}>Upload Health Document</h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          Index clinical reports, prescriptions, or imaging securely into your patient timeline.
        </p>

        <form onSubmit={handleSubmit}>
          <TextInput
            label="Document Title"
            placeholder="e.g. Lipid Profile & Liver Panel Oct 2024"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <SelectInput
              label="Document Category"
              options={RECORD_CATEGORIES.filter((c) => c !== 'All Categories')}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            />

            <TextInput
              label="Date of Record"
              type="date"
              value={recordDate}
              onChange={(e) => setRecordDate(e.target.value)}
              required
            />
          </div>

          <TextInput
            label="Doctor or Diagnostic Center"
            placeholder="e.g. Dr. Arvind Swaminathan (Apex Heart)"
            value={doctorOrLab}
            onChange={(e) => setDoctorOrLab(e.target.value)}
            required
          />

          <div className="form-field-group">
            <label className="form-label">Clinical Summary & Diagnosis Notes</label>
            <textarea
              className="form-control-textarea"
              rows={3}
              placeholder="Key observations, prescribed changes, or normal findings..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* File Upload Box */}
          <div className="form-field-group">
            <label className="form-label">Attach File (PDF, PNG, JPG — Max 5MB)</label>
            <div
              style={{
                border: '2px dashed var(--border-medium)',
                borderRadius: 'var(--radius-md)',
                padding: '24px',
                textAlign: 'center',
                background: 'var(--bg-card)',
                cursor: 'pointer'
              }}
              onClick={() => document.getElementById('vault-file-picker').click()}
            >
              <UploadCloud size={32} color="var(--accent-mint)" style={{ margin: '0 auto 8px' }} />
              <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
                {selectedFile ? selectedFile.name : 'Click or drop document here'}
              </p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {selectedFile
                  ? `${(selectedFile.size / 1024).toFixed(0)} KB • Ready to upload`
                  : 'Supported formats: PDF, PNG, JPG (Client preview only)'}
              </p>
              <input
                id="vault-file-picker"
                type="file"
                style={{ display: 'none' }}
                accept=".pdf,image/png,image/jpeg"
                onChange={handleFileChange}
              />
            </div>
            {fileError && (
              <span className="form-error-text" style={{ marginTop: '6px' }}>
                {fileError}
              </span>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '1.5rem' }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-upload-record" disabled={isSubmitting}>
              {isSubmitting ? 'Uploading...' : 'Save Document to Vault'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
