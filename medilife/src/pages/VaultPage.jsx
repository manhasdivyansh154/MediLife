import React, { useState, useMemo } from 'react';
import { Search, FolderHeart, Plus, Trash2, Eye, ShieldAlert, FileText, Calendar, Building, Info } from 'lucide-react';
import { useVault } from '../context/VaultContext';
import { RECORD_CATEGORIES } from '../data/mockVaultRecords';
import { UploadRecordModal } from '../components/vault/UploadRecordModal';
import { RecordPreviewModal } from '../components/vault/RecordPreviewModal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { EmptyState } from '../components/common/EmptyState';
import { useToast } from '../context/ToastContext';
import '../components/vault/vault.css';

export const VaultPage = () => {
  const { records, addRecord, deleteRecord } = useVault();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [sortOrder, setSortOrder] = useState('newest');

  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [previewingRecord, setPreviewingRecord] = useState(null);
  const [recordToDelete, setRecordToDelete] = useState(null);

  const { showSuccess } = useToast();

  const filteredRecords = useMemo(() => {
    return records
      .filter((rec) => {
        if (selectedCategory !== 'All Categories' && rec.category !== selectedCategory) {
          return false;
        }
        if (searchTerm.trim()) {
          const query = searchTerm.toLowerCase();
          const matchTitle = rec.title.toLowerCase().includes(query);
          const matchDoctor = rec.doctorOrLab.toLowerCase().includes(query);
          const matchDesc = rec.description.toLowerCase().includes(query);
          return matchTitle || matchDoctor || matchDesc;
        }
        return true;
      })
      .sort((a, b) => {
        const dateA = new Date(a.recordDate);
        const dateB = new Date(b.recordDate);
        return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
      });
  }, [records, selectedCategory, searchTerm, sortOrder]);

  const confirmDelete = () => {
    if (recordToDelete) {
      deleteRecord(recordToDelete.id);
      showSuccess(`Deleted document "${recordToDelete.title}"`);
      setRecordToDelete(null);
    }
  };

  return (
    <div className="page-wrapper container">
      {/* Header */}
      <div className="vault-header-section">
        <div>
          <h1 className="vault-title">
            Digital <span className="text-gradient-mint">Medical Vault</span>
          </h1>
          <p className="vault-subtext">
            Organize prescriptions, laboratory panels, radiology scans, and vaccine certificates in one lifetime personal health archive.
          </p>
        </div>
        <button
          type="button"
          className="btn-upload-record"
          onClick={() => setIsUploadOpen(true)}
        >
          <Plus size={18} />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Security Model & Prototype Disclaimer Banner */}
      <div className="vault-privacy-notice">
        <Info size={20} className="privacy-icon" />
        <div className="privacy-notice-text">
          <strong>Storage Architecture & Compliance Notice:</strong> In this client-side prototype, uploaded files and document metadata persist in browser session storage for seamless testing. In production, MedLife uses end-to-end envelope encryption with HIPAA-compliant private cloud buckets, strict RBAC authorization, and zero-knowledge clinician sharing.
        </div>
      </div>

      {/* Search & Categories Bar */}
      <div className="doctors-filter-panel glass-panel" style={{ marginBottom: '2rem' }}>
        <div className="filter-inputs-grid" style={{ gridTemplateColumns: '2fr 1.5fr 1fr' }}>
          <div className="doctor-search-input-wrap">
            <Search size={18} className="doc-search-icon" />
            <input
              type="text"
              className="doctor-search-input"
              placeholder="Search documents by title, doctor, or diagnosis..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="doctor-select-filter"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {RECORD_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            className="doctor-select-filter"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="newest">Sort: Newest First</option>
            <option value="oldest">Sort: Oldest First</option>
          </select>
        </div>
      </div>

      {/* Grid or Empty */}
      {filteredRecords.length > 0 ? (
        <div className="vault-records-grid">
          {filteredRecords.map((rec) => (
            <div key={rec.id} className="vault-record-card glass-panel">
              <div>
                <div className="record-top-row">
                  <span className="record-category-badge">{rec.category}</span>
                  <span className="record-date-badge">{rec.recordDate}</span>
                </div>

                <h3 className="record-title">{rec.title}</h3>
                <p className="record-clinician-source">
                  <Building size={13} style={{ display: 'inline', marginRight: 4 }} />
                  {rec.doctorOrLab}
                </p>

                <p className="record-desc">{rec.description}</p>

                <div className="record-file-info-chip">
                  <FileText size={14} color="var(--accent-mint)" />
                  <span>{rec.fileName}</span>
                  <span>({rec.fileSize})</span>
                </div>
              </div>

              <div className="record-actions-row">
                <button
                  type="button"
                  className="btn-preview-record"
                  onClick={() => setPreviewingRecord(rec)}
                >
                  <Eye size={15} />
                  <span>View Details</span>
                </button>

                <button
                  type="button"
                  className="btn-delete-record"
                  onClick={() => setRecordToDelete(rec)}
                  title="Delete Document"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={FolderHeart}
          title="No medical documents found"
          description="You haven't uploaded any records under this category yet. Click 'Upload Document' to add your first prescription or report."
          actionText="Upload Document"
          onAction={() => setIsUploadOpen(true)}
        />
      )}

      {/* Modals */}
      <UploadRecordModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUpload={(newRec) => addRecord(newRec)}
      />

      <RecordPreviewModal
        record={previewingRecord}
        isOpen={!!previewingRecord}
        onClose={() => setPreviewingRecord(null)}
      />

      <ConfirmDialog
        isOpen={!!recordToDelete}
        title="Remove Document from Vault?"
        message={`Are you sure you want to permanently delete "${recordToDelete?.title}"?`}
        confirmText="Delete Record"
        onConfirm={confirmDelete}
        onCancel={() => setRecordToDelete(null)}
      />
    </div>
  );
};
