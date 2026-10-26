import React from 'react';
import { CheckCircle2, Star, Calendar, Video, Building, MapPin } from 'lucide-react';
import './doctors.css';

export const DoctorCard = ({ doctor, onBook }) => {
  return (
    <div className="doctor-card glass-panel">
      <div>
        <div className="doctor-header-row">
          <div className="doctor-avatar-wrap">
            <img src={doctor.avatarUrl} alt={doctor.name} className="doctor-avatar" />
            {doctor.isVerified && (
              <span className="verification-badge-icon" title="MedLife Verified Medical Clinician">
                <CheckCircle2 size={13} />
              </span>
            )}
          </div>
          <div className="doctor-meta-col">
            <h3 className="doctor-name">{doctor.name}</h3>
            <span className="doctor-specialty">{doctor.specialization}</span>
            <span className="doctor-hospital-name">
              <Building size={12} /> {doctor.hospital}
            </span>
            <span className="doctor-hospital-name">
              <MapPin size={12} /> {doctor.city}
            </span>
          </div>
        </div>

        <p className="doctor-qualifications">{doctor.qualifications}</p>

        <div className="doctor-stats-row">
          <div className="stat-item">
            <span className="stat-sublabel">Experience</span>
            <span className="stat-data">{doctor.experienceYears}+ Years</span>
          </div>
          <div className="stat-item">
            <span className="stat-sublabel">Rating</span>
            <span className="stat-data rating">
              <Star size={13} fill="#FFC857" stroke="none" /> {doctor.rating} ({doctor.reviewsCount})
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-sublabel">Reg. Number</span>
            <span className="stat-data">{doctor.regNumber.split('-')[1]}</span>
          </div>
        </div>

        <p className="doctor-bio-snippet">{doctor.bio}</p>

        <div className="consultation-modes-tags">
          {doctor.modes.map((mode, idx) => (
            <span key={idx} className="mode-tag">
              {mode}
            </span>
          ))}
        </div>
      </div>

      <div className="doctor-card-footer">
        <div className="doctor-fee-display">
          <span className="fee-label">Consultation Fee</span>
          <span className="fee-amount">₹{doctor.consultationFee}</span>
        </div>
        <button
          type="button"
          className="btn-book-doctor"
          onClick={() => onBook(doctor)}
        >
          <Calendar size={15} />
          <span>Book Appointment</span>
        </button>
      </div>
    </div>
  );
};
