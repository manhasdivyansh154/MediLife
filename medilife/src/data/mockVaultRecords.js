/**
 * MedLife Digital Medical Vault Initial Data
 * Structured personal health record records with realistic clinician metadata.
 */

export const RECORD_CATEGORIES = [
  "All Categories",
  "Prescriptions",
  "Blood test reports",
  "Pathology reports",
  "Radiology reports",
  "Discharge summaries",
  "Vaccination records",
  "Allergy records",
  "Medical history"
];

export const mockVaultRecords = [
  {
    id: "rec-01",
    title: "Cardiology Review & Statin Prescription",
    category: "Prescriptions",
    doctorOrLab: "Dr. Arvind Swaminathan (Apex Heart)",
    recordDate: "2024-10-18",
    description: "Routine 6-month post-angioplasty review. Lipid goals achieved. Continued Atorvastatin 20mg and Telmisartan 40mg.",
    fileName: "Prescription_DrSwaminathan_Oct2024.pdf",
    fileSize: "420 KB",
    fileType: "application/pdf",
    previewUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=80",
    tags: ["Cardio", "Lipids", "Rx"],
    accessLog: [
      { timestamp: "2024-10-18 11:45 AM", user: "Dr. Arvind Swaminathan", action: "Uploaded Prescription" },
      { timestamp: "2024-10-18 01:20 PM", user: "Patient (You)", action: "Downloaded Copy" }
    ]
  },
  {
    id: "rec-02",
    title: "Comprehensive Metabolic & Lipid Panel",
    category: "Blood test reports",
    doctorOrLab: "Metropolis Healthcare Diagnostics",
    recordDate: "2024-10-14",
    description: "Fast-state venous blood evaluation. Fasting Blood Sugar: 94 mg/dL, Total Cholesterol: 168 mg/dL, Triglycerides: 130 mg/dL, LDL: 88 mg/dL.",
    fileName: "Metabolic_Lipid_Report_Oct2024.pdf",
    fileSize: "1.2 MB",
    fileType: "application/pdf",
    previewUrl: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&auto=format&fit=crop&q=80",
    tags: ["Lipid", "HbA1c", "Lab"],
    accessLog: [
      { timestamp: "2024-10-14 06:15 PM", user: "Metropolis Lab Tech", action: "Report Generated" },
      { timestamp: "2024-10-15 08:30 AM", user: "Patient (You)", action: "Viewed Online" }
    ]
  },
  {
    id: "rec-03",
    title: "Chest X-Ray PA View (Digital Radiography)",
    category: "Radiology reports",
    doctorOrLab: "Metro Diagnostic Imaging Center",
    recordDate: "2024-09-02",
    description: "Digital Chest Radiograph: Clear bilateral lung fields, normal cardiothoracic ratio, sharp costophrenic angles. No active focal consolidation.",
    fileName: "Chest_XRay_PA_Sep2024.png",
    fileSize: "3.4 MB",
    fileType: "image/png",
    previewUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&auto=format&fit=crop&q=80",
    tags: ["Radiology", "X-Ray", "Lungs"],
    accessLog: [
      { timestamp: "2024-09-02 04:00 PM", user: "Dr. S. Nair (Radiologist)", action: "Signed Off" }
    ]
  },
  {
    id: "rec-04",
    title: "Annual Influenza & Pneumococcal Vaccine Record",
    category: "Vaccination records",
    doctorOrLab: "CityCare Family Clinic",
    recordDate: "2024-07-15",
    description: "Quadrivalent Inactivated Influenza vaccine (Fluarix Tetra) administered in left deltoid. Batch #FX9023. Booster due July 2025.",
    fileName: "Vaccination_Certificate_Flu_2024.pdf",
    fileSize: "280 KB",
    fileType: "application/pdf",
    previewUrl: "https://images.unsplash.com/photo-1632053002928-196e1964f4ec?w=800&auto=format&fit=crop&q=80",
    tags: ["Vaccine", "Immunity", "Flu"],
    accessLog: [
      { timestamp: "2024-07-15 10:10 AM", user: "Staff Nurse Anita", action: "Recorded Administration" }
    ]
  },
  {
    id: "rec-05",
    title: "Penicillin & Sulfonamide Allergy Documentation",
    category: "Allergy records",
    doctorOrLab: "Apollo Immunopathology Division",
    recordDate: "2023-11-20",
    description: "Confirmed Type I IgE-mediated hypersensitivity reaction to Ampicillin/Amoxicillin with acute urticaria. Strict contraindication noted.",
    fileName: "Allergy_Alert_Record_Penicillin.pdf",
    fileSize: "350 KB",
    fileType: "application/pdf",
    previewUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=80",
    tags: ["Critical Allergy", "Penicillin", "Drug Alert"],
    accessLog: [
      { timestamp: "2023-11-20 03:00 PM", user: "Dr. K. Joseph", action: "Emergency Flag Raised" }
    ]
  }
];
