/**
 * MedLife Medicine Reminders Mock Data
 */

export const mockReminders = [
  {
    id: "rem-01",
    medicineName: "Atorvastatin",
    dosage: "20 mg (1 tablet)",
    instructions: "Take once daily at bedtime with water",
    frequency: "Daily",
    times: ["21:00"],
    startDate: "2024-10-01",
    endDate: "2025-04-01",
    prescribingDoctor: "Dr. Arvind Swaminathan",
    notes: "Avoid grapefruit juice. Take regularly for cholesterol control.",
    status: "active",
    logs: [
      { date: "2024-10-24", time: "21:05", status: "taken" },
      { date: "2024-10-23", time: "21:12", status: "taken" },
      { date: "2024-10-22", time: "21:00", status: "taken" }
    ],
    todayDoses: [
      { id: "td-01", time: "09:00 PM", status: "pending" } // or taken
    ]
  },
  {
    id: "rem-02",
    medicineName: "Metformin HCl",
    dosage: "500 mg (1 tablet)",
    instructions: "Twice daily immediately with meals",
    frequency: "Twice Daily",
    times: ["08:30", "20:30"],
    startDate: "2024-09-15",
    endDate: "2025-03-15",
    prescribingDoctor: "Dr. Tanvi Parekh",
    notes: "Take with breakfast and dinner to avoid gastric irritation.",
    status: "active",
    logs: [
      { date: "2024-10-25", time: "08:45", status: "taken" },
      { date: "2024-10-24", time: "08:35", status: "taken" },
      { date: "2024-10-24", time: "20:40", status: "taken" }
    ],
    todayDoses: [
      { id: "td-02", time: "08:30 AM", status: "taken" },
      { id: "td-03", time: "08:30 PM", status: "pending" }
    ]
  },
  {
    id: "rem-03",
    medicineName: "Cholecalciferol (Vit D3)",
    dosage: "60,000 IU (1 capsule)",
    instructions: "Once weekly after breakfast on Sunday morning",
    frequency: "Weekly",
    times: ["10:00"],
    startDate: "2024-10-01",
    endDate: "2024-11-26",
    prescribingDoctor: "Dr. Siddharth Kulkarni",
    notes: "8-week correction course for low Vitamin D.",
    status: "active",
    logs: [
      { date: "2024-10-20", time: "10:15", status: "taken" },
      { date: "2024-10-13", time: "09:50", status: "taken" }
    ],
    todayDoses: [
      { id: "td-04", time: "10:00 AM (Sunday)", status: "upcoming" }
    ]
  }
];
