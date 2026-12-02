export interface RehabProgram {
  id: string;
  title: string;
  duration: string;
  frequency: string;
  targetAudience: string;
  summary: string;
  phases: {
    phase: string;
    focus: string;
  }[];
  recommendedPackage: string;
  relatedServiceSlug: string;
}

export interface FacilityItem {
  id: string;
  name: string;
  zone: string;
  description: string;
  clinicalPurpose: string;
  image: string;
}

export const rehabPrograms: RehabProgram[] = [
  {
    id: "return-to-sport",
    title: "Return-to-Sport Pathway",
    duration: "6–10 Weeks (Illustrative Pathway)",
    frequency: "1–2 clinic sessions / week + home plan",
    targetAudience: "Runners, recreational athletes, and active adults recovering from knee, ankle, or shoulder strains.",
    summary:
      "A structured progression moving from symptom settling and strength baselines to change-of-direction control and confident training volume.",
    phases: [
      { phase: "Phase 1 (Weeks 1–2)", focus: "Calm tissue irritability, restore joint range, establish isometric strength." },
      { phase: "Phase 2 (Weeks 3–5)", focus: "Progressive resistance loading, single-leg stability, and kinetic-chain control." },
      { phase: "Phase 3 (Weeks 6+)", focus: "Paced impact reintroduction, symmetry checks, and return-to-sport guidance." },
    ],
    recommendedPackage: "Standard Therapy Package",
    relatedServiceSlug: "sports-injury-rehabilitation",
  },
  {
    id: "spine-posture-reset",
    title: "Spine & Posture Comfort Program",
    duration: "4–6 Weeks (Illustrative Pathway)",
    frequency: "1 session / week + 10-min daily desk resets",
    targetAudience: "Desk-based professionals and individuals experiencing recurring neck, upper-back, or lumbar tightness.",
    summary:
      "Blends targeted manual therapy, thoracic mobility, deep postural endurance, and ergonomic workstation coaching for lasting workday comfort.",
    phases: [
      { phase: "Phase 1 (Weeks 1–2)", focus: "Assess movement triggers, gentle mobilisation, workstation ergonomics review." },
      { phase: "Phase 2 (Weeks 3–4)", focus: "Hip hinge, scapular stability, and thoracic rotation conditioning." },
      { phase: "Phase 3 (Weeks 5–6)", focus: "Load resilience, travel/work habits, and flare-up prevention toolkit." },
    ],
    recommendedPackage: "Basic Recovery Package",
    relatedServiceSlug: "back-pain-consultation",
  },
  {
    id: "post-op-joint",
    title: "Post-Operative Joint Recovery Track",
    duration: "8–12+ Weeks (Surgeon-Protocol Aligned)",
    frequency: "2 sessions / week early phase, tapering to weekly",
    targetAudience: "Clients recovering from knee/hip replacement, ACL reconstruction, or rotator cuff repair.",
    summary:
      "Protocol-respecting milestones focused on swelling control, safe range recovery, symmetrical walking mechanics, and functional strength.",
    phases: [
      { phase: "Early Protection", focus: "Swelling comfort, gentle assisted range of motion, safe mobility aid use." },
      { phase: "Mid Rebuild", focus: "Reformer low-load strengthening, gait symmetry, stair and transfer confidence." },
      { phase: "Functional Return", focus: "Endurance, recreational walking/swimming readiness, long-term joint care." },
    ],
    recommendedPackage: "Extended Rehabilitation Package",
    relatedServiceSlug: "post-surgery-rehabilitation",
  },
  {
    id: "active-ageing-balance",
    title: "Active Ageing Balance & Strength Program",
    duration: "6–8 Weeks (Illustrative Pathway)",
    frequency: "1–2 gentle sessions / week",
    targetAudience: "Older adults wanting steadier walking balance, stair confidence, and bone-supportive resistance exercise.",
    summary:
      "Supportive, unhurried balance and lower-body strength coaching built around everyday independence and falls-risk reduction.",
    phases: [
      { phase: "Baseline & Safety", focus: "Gait, footwear, and sit-to-stand assessment in a calm step-free studio." },
      { phase: "Steadiness Building", focus: "Parallel-bar stepping drills, ankle/hip strength, and reactive balance." },
      { phase: "Everyday Freedom", focus: "Outdoor walking confidence, pacing, and maintainable home routines." },
    ],
    recommendedPackage: "Standard Therapy Package",
    relatedServiceSlug: "geriatric-physiotherapy",
  },
  {
    id: "neuro-mobility",
    title: "Neurological Mobility & Coordination Track",
    duration: "8–12 Weeks (Individualised Pacing)",
    frequency: "1–2 sessions / week with caregiver option",
    targetAudience: "Individuals navigating stroke recovery, Parkinson's mobility changes, or peripheral nerve conditions.",
    summary:
      "Task-oriented gait, transfer, and coordination practice emphasising purposeful repetition, rhythmic cueing, and energy conservation.",
    phases: [
      { phase: "Functional Mapping", focus: "Identify priority daily tasks, transfer safety, and fatigue thresholds." },
      { phase: "Task Repetition", focus: "Supported gait cadence, obstacle negotiation, and upper-limb coordination." },
      { phase: "Community Confidence", focus: "Caregiver integration and sustainable home movement strategies." },
    ],
    recommendedPackage: "Extended Rehabilitation Package",
    relatedServiceSlug: "neurological-rehabilitation",
  },
];

export const facilities: FacilityItem[] = [
  {
    id: "clinical-reformer",
    name: "Clinical Pilates Reformer & Cadillac Studio",
    zone: "Movement Lab",
    description:
      "Spring-loaded clinical reformers allow finely graded, joint-friendly resistance in lying, seated, or standing positions—ideal for early post-op and spine care.",
    clinicalPurpose: "Low-impact progressive loading & core control",
    image: "/images/scenes/equipment-facility.svg",
  },
  {
    id: "force-plate",
    name: "Dual Force-Plate & Gait Assessment Mat",
    zone: "Biomechanics Corner",
    description:
      "Measures left-to-right weight distribution, balance sway, and landing symmetry in real time so recovery milestones are visible and objective.",
    clinicalPurpose: "Symmetry tracking, balance & return-to-sport checks",
    image: "/images/scenes/service-sports.svg",
  },
  {
    id: "parallel-bars",
    name: "Full-Length Parallel Bars & Balance Course",
    zone: "Gait & Active Ageing Zone",
    description:
      "Height-adjustable safety rails paired with variable-density foam pads and low step blocks for confident neurological and older-adult gait retraining.",
    clinicalPurpose: "Supported gait training & falls-prevention practice",
    image: "/images/scenes/service-recovery.svg",
  },
  {
    id: "private-suites",
    name: "Private Acoustic-Damped Treatment Suites",
    zone: "Consultation Wing",
    description:
      "Five sunlit private rooms equipped with electric high-low plinths, anatomical education models, and calm natural textures for unhurried 1-on-1 conversations.",
    clinicalPurpose: "Confidential assessment, manual therapy & education",
    image: "/images/scenes/about-clinic.svg",
  },
  {
    id: "ergonomic-bay",
    name: "Workstation & Posture Simulation Bay",
    zone: "Spine & Ergonomics Corner",
    description:
      "Adjustable sit-stand desk, monitor arms, and ergonomic seating allow therapists to fine-tune your real workday mechanics and neck/back comfort.",
    clinicalPurpose: "Workplace posture assessment & practical micro-breaks",
    image: "/images/scenes/service-spine.svg",
  },
  {
    id: "dynamometry",
    name: "Digital Handheld Dynamometry & Cable Station",
    zone: "Strength Progression Zone",
    description:
      "Measures isolated muscle force accurately while smooth multi-angle cable pulleys enable functional reaching, pulling, and sport-specific movements.",
    clinicalPurpose: "Objective strength baselines & graduated resistance",
    image: "/images/scenes/hero-rehab.svg",
  },
];
