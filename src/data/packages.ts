export interface SessionPackage {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  sessionsCount: number;
  demoPrice: number;
  perSessionEquivalent: number;
  validity: string;
  highlighted?: boolean;
  badge?: string;
  idealFor: string;
  features: string[];
}

export const sessionPackages: SessionPackage[] = [
  {
    id: "single-session",
    slug: "single-session",
    name: "Single Session",
    subtitle: "Pay-as-you-go consultation or review",
    sessionsCount: 1,
    demoPrice: 95,
    perSessionEquivalent: 95,
    validity: "Valid for 1 visit",
    idealFor: "Initial movement screening, posture check, or one-off follow-up review.",
    features: [
      "45–60 min 1-on-1 physiotherapist consultation",
      "Comprehensive movement & joint screening",
      "Immediate home exercise & comfort guidance",
      "No upfront multi-session commitment",
    ],
  },
  {
    id: "basic-recovery",
    slug: "basic-recovery",
    name: "Basic Recovery Package",
    subtitle: "Focused short-term relief & guided reset",
    sessionsCount: 4,
    demoPrice: 340,
    perSessionEquivalent: 85,
    validity: "Valid for 3 months",
    idealFor: "Acute neck/back stiffness, mild strains, and ergonomic posture resets.",
    features: [
      "4 x 1-on-1 physiotherapy sessions",
      "Includes initial assessment + 3 follow-ups",
      "Tailored digital home exercise guide",
      "Priority WhatsApp appointment rescheduling",
    ],
  },
  {
    id: "standard-therapy",
    slug: "standard-therapy",
    name: "Standard Therapy Package",
    subtitle: "Our most chosen progressive rehab pathway",
    sessionsCount: 8,
    demoPrice: 640,
    perSessionEquivalent: 80,
    validity: "Valid for 5 months",
    highlighted: true,
    badge: "Most Popular (Demo)",
    idealFor: "Sports tendon recovery, persistent back/shoulder pain, and active ageing balance.",
    features: [
      "8 x 1-on-1 physiotherapy sessions",
      "Mid-program strength & mobility reassessment",
      "Movement Lab & Reformer equipment access during sessions",
      "Custom progressive home exercise updates",
      "Coordinated GP/coach summary note on request",
    ],
  },
  {
    id: "extended-rehabilitation",
    slug: "extended-rehabilitation",
    name: "Extended Rehabilitation Package",
    subtitle: "Comprehensive milestone-based recovery",
    sessionsCount: 12,
    demoPrice: 900,
    perSessionEquivalent: 75,
    validity: "Valid for 8 months",
    idealFor: "Post-surgery joint rehabilitation, neurological mobility tracks, and multi-phase sport return.",
    features: [
      "12 x 1-on-1 physiotherapy sessions",
      "Baseline + 6-week + discharge symmetry assessments",
      "Full Movement Lab, Force-Plate & Parallel Bar access",
      "Surgeon/specialist progress report summary",
      "Caregiver/family coaching session included",
    ],
  },
];

export const packageComparisonRows = [
  {
    feature: "1-on-1 Physiotherapist Time",
    values: ["45–60 mins", "4 x 45–60 mins", "8 x 45–60 mins", "12 x 45–60 mins"],
  },
  {
    feature: "Demo Rate per Session",
    values: ["$95 (Demo)", "$85 (Demo)", "$80 (Demo)", "$75 (Demo)"],
  },
  {
    feature: "Package Validity Window",
    values: ["Single visit", "3 months", "5 months", "8 months"],
  },
  {
    feature: "Written Home Exercise Plan",
    values: ["Included", "Included + 1 update", "Ongoing updates", "Full phased updates"],
  },
  {
    feature: "Movement Lab & Reformer Access",
    values: ["During session", "During sessions", "Full integration", "Full integration + Force Plate"],
  },
  {
    feature: "Progress Reassessment Benchmark",
    values: ["Baseline only", "Visit 4 check-in", "Mid & end review", "Baseline, Mid & Discharge"],
  },
  {
    feature: "Specialist / GP Summary Note",
    values: ["Optional add-on", "On request", "Included", "Included + Surgeon sync"],
  },
];

export const individualPricingItems = [
  {
    service: "Initial Physiotherapy Consultation (50–60 mins)",
    demoPrice: "$105 (Demo)",
    notes: "Full movement assessment, clinical reasoning explanation, and initial treatment.",
  },
  {
    service: "Standard Follow-Up Physiotherapy Session (45 mins)",
    demoPrice: "$95 (Demo)",
    notes: "Hands-on care, exercise progression, and Movement Lab coaching.",
  },
  {
    service: "Posture & Ergonomic Workstation Assessment (45–50 mins)",
    demoPrice: "$95 (Demo)",
    notes: "Includes workspace simulation and a personalised 5-minute desk mobility toolkit.",
  },
  {
    service: "Neurological / Geriatric Extended Consultation (60 mins)",
    demoPrice: "$110 (Demo)",
    notes: "Unhurried functional gait, balance, and caregiver-inclusive pacing.",
  },
  {
    service: "Written Progress Summary for GP / Insurer / Coach",
    demoPrice: "$25 (Demo) — Free with 8+ session packages",
    notes: "Concise clinical summary documenting baseline measures and mobility goals.",
  },
];
