/**
 * MedLife Diagnostic Laboratories & Test Catalog Mock Data
 */

export const DIAGNOSTIC_CATEGORIES = [
  "All Categories",
  "Complete Hemogram (CBC)",
  "Diabetes & HbA1c",
  "Lipid Profile & Cardiac",
  "Thyroid Function (T3/T4/TSH)",
  "Liver Function (LFT)",
  "Kidney Function (KFT)",
  "Vitamin & Mineral Panels",
  "Full Body Health Packages"
];

export const mockDiagnosticTests = [
  {
    id: "test-01",
    name: "Complete Blood Count (CBC) with ESR",
    category: "Complete Hemogram (CBC)",
    description: "Evaluates red blood cells, white blood cells, platelets, hemoglobin, hematocrit, and erythrocyte sedimentation rate.",
    fastingRequired: "No fasting required",
    reportTurnaround: "6 to 8 hours",
    sampleType: "Whole Blood (EDTA)",
    typicalPriceRange: "₹350 - ₹500"
  },
  {
    id: "test-02",
    name: "HbA1c (Glycated Hemoglobin) + Fasting Glucose",
    category: "Diabetes & HbA1c",
    description: "Measures average blood sugar levels over the past 90 days. Gold standard for diabetes monitoring.",
    fastingRequired: "10-12 hours overnight fasting",
    reportTurnaround: "12 hours",
    sampleType: "Venous Blood",
    typicalPriceRange: "₹600 - ₹850"
  },
  {
    id: "test-03",
    name: "Comprehensive Lipid Profile (7 Parameters)",
    category: "Lipid Profile & Cardiac",
    description: "Total Cholesterol, HDL, LDL, VLDL, Triglycerides, Total/HDL Ratio, Non-HDL Cholesterol.",
    fastingRequired: "12 hours overnight fasting",
    reportTurnaround: "12 to 24 hours",
    sampleType: "Serum",
    typicalPriceRange: "₹750 - ₹1,100"
  },
  {
    id: "test-04",
    name: "Thyroid Panel (Total T3, Total T4, Ultrasensitive TSH)",
    category: "Thyroid Function (T3/T4/TSH)",
    description: "Evaluates pituitary-thyroid gland endocrine axis for hypothyroidism and hyperthyroidism.",
    fastingRequired: "Early morning sample preferred",
    reportTurnaround: "12 hours",
    sampleType: "Serum",
    typicalPriceRange: "₹500 - ₹750"
  },
  {
    id: "test-05",
    name: "Liver Function Test (LFT) - 11 Parameters",
    category: "Liver Function (LFT)",
    description: "Bilirubin total/direct/indirect, SGOT (AST), SGPT (ALT), Alkaline Phosphatase, Total Protein, Albumin, Globulin, A/G Ratio.",
    fastingRequired: "8 hours fasting",
    reportTurnaround: "12 hours",
    sampleType: "Serum",
    typicalPriceRange: "₹700 - ₹950"
  },
  {
    id: "test-06",
    name: "Kidney Function Test (KFT / RFT) with Electrolytes",
    category: "Kidney Function (KFT)",
    description: "Blood Urea Nitrogen (BUN), Serum Creatinine, Uric Acid, Sodium, Potassium, Chloride, Calcium.",
    fastingRequired: "No fasting required",
    reportTurnaround: "12 hours",
    sampleType: "Serum",
    typicalPriceRange: "₹800 - ₹1,200"
  },
  {
    id: "test-07",
    name: "25-Hydroxy Vitamin D3 & Vitamin B12 Duo",
    category: "Vitamin & Mineral Panels",
    description: "Comprehensive screening for musculoskeletal bone strength, immune health, and neuronal health.",
    fastingRequired: "No fasting required",
    reportTurnaround: "24 hours",
    sampleType: "Serum",
    typicalPriceRange: "₹1,400 - ₹2,000"
  },
  {
    id: "test-08",
    name: "Executive Master Health Checkup (85+ Parameters)",
    category: "Full Body Health Packages",
    description: "Includes CBC, Lipid, LFT, KFT, Thyroid, HbA1c, Vitamin D3, Vitamin B12, Urine Routine, Iron Studies, ECG integration.",
    fastingRequired: "10-12 hours overnight fasting",
    reportTurnaround: "24 to 36 hours",
    sampleType: "Blood & Urine",
    typicalPriceRange: "₹2,499 - ₹3,499"
  }
];

export const mockLabs = [
  {
    id: "lab-01",
    name: "Metropolis Healthcare Diagnostics",
    city: "Mumbai",
    address: "Central Lab, Kohinoor City, Kurla West",
    rating: 4.8,
    reviewsCount: 1420,
    accreditation: "NABL & CAP Accredited",
    homeCollection: true,
    openingHours: "06:30 AM - 09:00 PM",
    contactPhone: "+91 22 6650 5555",
    featuredPackage: "Advanced Smart Wellness",
    packagePrice: 1999,
    testCatalog: ["Complete Blood Count (CBC) with ESR", "HbA1c (Glycated Hemoglobin) + Fasting Glucose", "Comprehensive Lipid Profile (7 Parameters)", "Liver Function Test (LFT) - 11 Parameters", "25-Hydroxy Vitamin D3 & Vitamin B12 Duo"]
  },
  {
    id: "lab-02",
    name: "Dr. Lal PathLabs Center of Excellence",
    city: "Delhi NCR",
    address: "National Reference Lab, Sector 18, Rohini",
    rating: 4.9,
    reviewsCount: 2840,
    accreditation: "NABL, ISO 15189 Certified",
    homeCollection: true,
    openingHours: "06:00 AM - 10:00 PM",
    contactPhone: "+91 11 3988 5050",
    featuredPackage: "Swasthfit Super Comprehensive",
    packagePrice: 2299,
    testCatalog: ["Complete Blood Count (CBC) with ESR", "Thyroid Panel (Total T3, Total T4, Ultrasensitive TSH)", "Kidney Function Test (KFT / RFT) with Electrolytes", "Comprehensive Lipid Profile (7 Parameters)", "Executive Master Health Checkup (85+ Parameters)"]
  },
  {
    id: "lab-03",
    name: "Apollo Diagnostics Reference Laboratory",
    city: "Bangalore",
    address: "14th Cross, 100 Feet Road, Indiranagar",
    rating: 4.7,
    reviewsCount: 980,
    accreditation: "NABL & JCI Accredited",
    homeCollection: true,
    openingHours: "07:00 AM - 08:30 PM",
    contactPhone: "+91 80 4400 4400",
    featuredPackage: "Apollo ProHealth Essential",
    packagePrice: 1850,
    testCatalog: ["Complete Blood Count (CBC) with ESR", "HbA1c (Glycated Hemoglobin) + Fasting Glucose", "Liver Function Test (LFT) - 11 Parameters", "Thyroid Panel (Total T3, Total T4, Ultrasensitive TSH)"]
  },
  {
    id: "lab-04",
    name: "Thyrocare Technologies Hub",
    city: "Hyderabad",
    address: "Plot 42, Hitec City Main Road",
    rating: 4.6,
    reviewsCount: 1650,
    accreditation: "NABL & ICMR Approved",
    homeCollection: true,
    openingHours: "06:00 AM - 08:00 PM",
    contactPhone: "+91 40 4040 2020",
    featuredPackage: "Aarogyam Complete Profile",
    packagePrice: 1499,
    testCatalog: ["Thyroid Panel (Total T3, Total T4, Ultrasensitive TSH)", "25-Hydroxy Vitamin D3 & Vitamin B12 Duo", "Comprehensive Lipid Profile (7 Parameters)", "Kidney Function Test (KFT / RFT) with Electrolytes"]
  },
  {
    id: "lab-05",
    name: "SRL / Agilus Diagnostics Center",
    city: "Pune",
    address: "Near Deccan Gymkhana, FC Road",
    rating: 4.8,
    reviewsCount: 790,
    accreditation: "NABL Certified",
    homeCollection: true,
    openingHours: "06:30 AM - 09:00 PM",
    contactPhone: "+91 20 6700 8000",
    featuredPackage: "Total Care Wellness Gold",
    packagePrice: 2150,
    testCatalog: ["Complete Blood Count (CBC) with ESR", "Liver Function Test (LFT) - 11 Parameters", "HbA1c (Glycated Hemoglobin) + Fasting Glucose", "Executive Master Health Checkup (85+ Parameters)"]
  },
  {
    id: "lab-06",
    name: "Medall Healthcare Diagnostics",
    city: "Chennai",
    address: "Gopathi Narayanaswami Chetty Rd, T. Nagar",
    rating: 4.7,
    reviewsCount: 610,
    accreditation: "NABL Certified",
    homeCollection: true,
    openingHours: "07:00 AM - 08:00 PM",
    contactPhone: "+91 44 4567 8900",
    featuredPackage: "Medall Smart Screen",
    packagePrice: 1699,
    testCatalog: ["Complete Blood Count (CBC) with ESR", "Comprehensive Lipid Profile (7 Parameters)", "Thyroid Panel (Total T3, Total T4, Ultrasensitive TSH)"]
  }
];
