/**
 * MedLife Doctor Directory Mock Data
 * Realistic clinicians across disciplines with sample availability slots and credentials.
 */

export const DOCTOR_SPECIALTIES = [
  "All Specialties",
  "Cardiology",
  "Neurology",
  "General Medicine",
  "Pediatrics",
  "Dermatology",
  "Orthopedics",
  "Endocrinology",
  "Psychiatry",
  "Pulmonology",
  "Gastroenterology"
];

export const CITIES = [
  "All Cities",
  "Mumbai",
  "Delhi NCR",
  "Bangalore",
  "Hyderabad",
  "Pune",
  "Chennai",
  "Kolkata",
  "Ahmedabad"
];

export const mockDoctors = [
  {
    id: "doc-01",
    name: "Dr. Arvind Swaminathan",
    specialization: "Cardiology",
    qualifications: "MBBS, MD (Medicine), DM (Cardiology), FACC",
    regNumber: "MCI-48291-MH",
    experienceYears: 16,
    city: "Mumbai",
    hospital: "Apex Heart & Vascular Institute, Bandra",
    consultationFee: 1200,
    rating: 4.9,
    reviewsCount: 342,
    modes: ["Video Consultation", "In-Clinic Visit"],
    languages: ["English", "Hindi", "Marathi"],
    isVerified: true,
    avatarUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&auto=format&fit=crop&q=80",
    bio: "Interventional cardiologist specializing in coronary angioplasty, heart failure management, and preventive cardiac wellness with over 16 years of clinical excellence.",
    availableSlots: [
      { id: "s-101", date: "Tomorrow", time: "10:00 AM", isBooked: false },
      { id: "s-102", date: "Tomorrow", time: "11:30 AM", isBooked: false },
      { id: "s-103", date: "Tomorrow", time: "04:30 PM", isBooked: true },
      { id: "s-104", date: "In 2 Days", time: "02:00 PM", isBooked: false },
      { id: "s-105", date: "In 2 Days", time: "05:00 PM", isBooked: false }
    ]
  },
  {
    id: "doc-02",
    name: "Dr. Ananya Roy",
    specialization: "Neurology",
    qualifications: "MBBS, MD (Internal Med), DM (Neurology), FINR",
    regNumber: "DMC-89312-DL",
    experienceYears: 12,
    city: "Delhi NCR",
    hospital: "Metro Neuro Sciences Center, Saket",
    consultationFee: 1100,
    rating: 4.8,
    reviewsCount: 218,
    modes: ["Video Consultation", "In-Clinic Visit", "Audio Call"],
    languages: ["English", "Hindi", "Bengali"],
    isVerified: true,
    avatarUrl: "https://images.unsplash.com/photo-1594824813511-6677f54c9359?w=300&auto=format&fit=crop&q=80",
    bio: "Senior consultant neurologist focusing on migraine therapeutics, epilepsy management, stroke rehabilitation, and peripheral neuropathies.",
    availableSlots: [
      { id: "s-201", date: "Tomorrow", time: "09:30 AM", isBooked: false },
      { id: "s-202", date: "Tomorrow", time: "01:00 PM", isBooked: false },
      { id: "s-203", date: "In 2 Days", time: "11:00 AM", isBooked: false }
    ]
  },
  {
    id: "doc-03",
    name: "Dr. Siddharth Kulkarni",
    specialization: "General Medicine",
    qualifications: "MBBS, DNB (Family Medicine), FCGP",
    regNumber: "KMC-67123-KA",
    experienceYears: 14,
    city: "Bangalore",
    hospital: "CloudNine Health Hub, Indiranagar",
    consultationFee: 700,
    rating: 4.9,
    reviewsCount: 512,
    modes: ["Video Consultation", "In-Clinic Visit", "Audio Call"],
    languages: ["English", "Hindi", "Kannada"],
    isVerified: true,
    avatarUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=300&auto=format&fit=crop&q=80",
    bio: "Compassionate primary care physician dedicated to lifestyle diseases, diabetes control, geriatric health, and acute fever management.",
    availableSlots: [
      { id: "s-301", date: "Today", time: "03:00 PM", isBooked: false },
      { id: "s-302", date: "Tomorrow", time: "10:30 AM", isBooked: false },
      { id: "s-303", date: "Tomorrow", time: "06:00 PM", isBooked: false }
    ]
  },
  {
    id: "doc-04",
    name: "Dr. Priya Nandakumar",
    specialization: "Dermatology",
    qualifications: "MBBS, MD (Dermatology, Venereology & Leprosy)",
    regNumber: "TSMC-33104-TS",
    experienceYears: 9,
    city: "Hyderabad",
    hospital: "Aura Skin & Hair Clinic, Jubilee Hills",
    consultationFee: 900,
    rating: 4.7,
    reviewsCount: 189,
    modes: ["Video Consultation", "In-Clinic Visit"],
    languages: ["English", "Telugu", "Hindi"],
    isVerified: true,
    avatarUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&auto=format&fit=crop&q=80",
    bio: "Expert aesthetic and clinical dermatologist handling adult acne, eczema, psoriasis biologics, and laser skin treatments.",
    availableSlots: [
      { id: "s-401", date: "Tomorrow", time: "11:00 AM", isBooked: false },
      { id: "s-402", date: "Tomorrow", time: "03:30 PM", isBooked: false },
      { id: "s-403", date: "In 3 Days", time: "04:00 PM", isBooked: false }
    ]
  },
  {
    id: "doc-05",
    name: "Dr. Rajeshwar Verma",
    specialization: "Orthopedics",
    qualifications: "MBBS, MS (Orthopedics), M.Ch (Joint Replacement - UK)",
    regNumber: "MMC-12948-MH",
    experienceYears: 20,
    city: "Pune",
    hospital: "Sancheti Memorial Orthopedic Center, Shivajinagar",
    consultationFee: 1300,
    rating: 4.9,
    reviewsCount: 420,
    modes: ["In-Clinic Visit", "Video Consultation"],
    languages: ["English", "Hindi", "Marathi"],
    isVerified: true,
    avatarUrl: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&auto=format&fit=crop&q=80",
    bio: "Senior orthopedic joint replacement surgeon specializing in minimally invasive total knee & hip arthroplasty and sports ligament injuries.",
    availableSlots: [
      { id: "s-501", date: "Tomorrow", time: "02:00 PM", isBooked: false },
      { id: "s-502", date: "In 2 Days", time: "10:00 AM", isBooked: false }
    ]
  },
  {
    id: "doc-06",
    name: "Dr. Meenakshi Sundaram",
    specialization: "Pediatrics",
    qualifications: "MBBS, MD (Pediatrics), Fellowship in Neonatology",
    regNumber: "TNMC-77641-TN",
    experienceYears: 11,
    city: "Chennai",
    hospital: "Rainbow Children's Specialty Clinic, Anna Nagar",
    consultationFee: 850,
    rating: 4.9,
    reviewsCount: 310,
    modes: ["Video Consultation", "In-Clinic Visit"],
    languages: ["English", "Tamil", "Hindi"],
    isVerified: true,
    avatarUrl: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=300&auto=format&fit=crop&q=80",
    bio: "Dedicated pediatrician with specialized expertise in infant immunization schedules, developmental milestones, childhood asthma, and pediatric nutrition.",
    availableSlots: [
      { id: "s-601", date: "Today", time: "04:30 PM", isBooked: false },
      { id: "s-602", date: "Tomorrow", time: "09:00 AM", isBooked: false },
      { id: "s-603", date: "Tomorrow", time: "01:30 PM", isBooked: false }
    ]
  },
  {
    id: "doc-07",
    name: "Dr. Kabir Sen",
    specialization: "Psychiatry",
    qualifications: "MBBS, MD (Psychiatry), MRCPsych (UK)",
    regNumber: "WBMC-55912-WB",
    experienceYears: 13,
    city: "Kolkata",
    hospital: "MindWell Behavioral Clinic, Salt Lake",
    consultationFee: 1400,
    rating: 4.8,
    reviewsCount: 260,
    modes: ["Video Consultation", "Audio Call", "In-Clinic Visit"],
    languages: ["English", "Bengali", "Hindi"],
    isVerified: true,
    avatarUrl: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&auto=format&fit=crop&q=80",
    bio: "Consultant psychiatrist offering compassionate evidence-based treatment for adult ADHD, depressive disorders, panic anxiety, and workplace burnout.",
    availableSlots: [
      { id: "s-701", date: "Tomorrow", time: "03:00 PM", isBooked: false },
      { id: "s-702", date: "Tomorrow", time: "06:00 PM", isBooked: false },
      { id: "s-703", date: "In 2 Days", time: "11:30 AM", isBooked: false }
    ]
  },
  {
    id: "doc-08",
    name: "Dr. Tanvi Parekh",
    specialization: "Endocrinology",
    qualifications: "MBBS, MD (Med), DM (Endocrinology - AIIMS)",
    regNumber: "GMC-88124-GJ",
    experienceYears: 10,
    city: "Ahmedabad",
    hospital: "Harmony Endocrine & Metabolic Care, SG Highway",
    consultationFee: 1000,
    rating: 4.8,
    reviewsCount: 175,
    modes: ["Video Consultation", "In-Clinic Visit"],
    languages: ["English", "Gujarati", "Hindi"],
    isVerified: true,
    avatarUrl: "https://images.unsplash.com/photo-1594824813511-6677f54c9359?w=300&auto=format&fit=crop&q=80",
    bio: "AIIMS-trained endocrinologist with special interest in complex Type 1/2 diabetes, Hashimoto's thyroiditis, PCOS management, and osteoporosis.",
    availableSlots: [
      { id: "s-801", date: "Tomorrow", time: "10:00 AM", isBooked: false },
      { id: "s-802", date: "Tomorrow", time: "02:30 PM", isBooked: false }
    ]
  },
  {
    id: "doc-09",
    name: "Dr. Rohan Chhabra",
    specialization: "Pulmonology",
    qualifications: "MBBS, MD (Pulmonary Medicine), FCCN",
    regNumber: "DMC-41982-DL",
    experienceYears: 15,
    city: "Delhi NCR",
    hospital: "Breathe Easy Chest Clinic, South Ext",
    consultationFee: 1100,
    rating: 4.7,
    reviewsCount: 198,
    modes: ["Video Consultation", "In-Clinic Visit"],
    languages: ["English", "Hindi", "Punjabi"],
    isVerified: true,
    avatarUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=300&auto=format&fit=crop&q=80",
    bio: "Senior pulmonologist treating chronic allergic cough, severe asthma, obstructive sleep apnea, post-viral pulmonary fibrosis, and COPD.",
    availableSlots: [
      { id: "s-901", date: "Tomorrow", time: "11:30 AM", isBooked: false },
      { id: "s-902", date: "In 2 Days", time: "04:00 PM", isBooked: false }
    ]
  },
  {
    id: "doc-10",
    name: "Dr. Sneha Hegde",
    specialization: "Gastroenterology",
    qualifications: "MBBS, MD, DM (Medical Gastroenterology)",
    regNumber: "KMC-99214-KA",
    experienceYears: 11,
    city: "Bangalore",
    hospital: "Digestive Health & Endoscopy Institute, Koramangala",
    consultationFee: 1150,
    rating: 4.9,
    reviewsCount: 224,
    modes: ["Video Consultation", "In-Clinic Visit"],
    languages: ["English", "Kannada", "Hindi"],
    isVerified: true,
    avatarUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&auto=format&fit=crop&q=80",
    bio: "Specialist in inflammatory bowel disease (Crohn's & Colitis), refractory GERD, fatty liver regression, and therapeutic endoscopy.",
    availableSlots: [
      { id: "s-1001", date: "Tomorrow", time: "10:30 AM", isBooked: false },
      { id: "s-1002", date: "Tomorrow", time: "03:00 PM", isBooked: false }
    ]
  },
  {
    id: "doc-11",
    name: "Dr. Farhan Mirza",
    specialization: "Cardiology",
    qualifications: "MBBS, MD, DNB (Cardiology), FSCAI",
    regNumber: "TSMC-21894-TS",
    experienceYears: 14,
    city: "Hyderabad",
    hospital: "Pulse Heart Hospital, Banjara Hills",
    consultationFee: 1250,
    rating: 4.8,
    reviewsCount: 310,
    modes: ["Video Consultation", "In-Clinic Visit"],
    languages: ["English", "Urdu", "Hindi", "Telugu"],
    isVerified: true,
    avatarUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&auto=format&fit=crop&q=80",
    bio: "Cardiovascular specialist with profound experience in arrhythmia management, pacemaker implantation, and hypertension therapeutics.",
    availableSlots: [
      { id: "s-1101", date: "Today", time: "05:00 PM", isBooked: false },
      { id: "s-1102", date: "Tomorrow", time: "01:00 PM", isBooked: false }
    ]
  },
  {
    id: "doc-12",
    name: "Dr. Shalini Deshmukh",
    specialization: "Dermatology",
    qualifications: "MBBS, DDVL (Dermatology)",
    regNumber: "MMC-76503-MH",
    experienceYears: 8,
    city: "Mumbai",
    hospital: "SkinCraft Clinic, Powai",
    consultationFee: 800,
    rating: 4.6,
    reviewsCount: 145,
    modes: ["Video Consultation", "In-Clinic Visit", "Audio Call"],
    languages: ["English", "Marathi", "Hindi"],
    isVerified: true,
    avatarUrl: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=300&auto=format&fit=crop&q=80",
    bio: "Dedicated clinician catering to pediatric eczema, hair fall trichology, nail fungal infections, and chronic allergic dermatoses.",
    availableSlots: [
      { id: "s-1201", date: "Tomorrow", time: "11:00 AM", isBooked: false },
      { id: "s-1202", date: "In 2 Days", time: "04:30 PM", isBooked: false }
    ]
  }
];
