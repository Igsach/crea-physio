export interface ServiceItem {
  slug: string;
  title: string;
  category:
    | "Sports & Orthopaedic"
    | "Spine & Posture"
    | "Surgical & Neurological"
    | "Active Ageing & Mobility";
  shortDescription: string;
  popular: boolean;
  duration: string;
  image: string;
  overview: string;
  whoMayBenefit: string[];
  therapyApproach: {
    title: string;
    detail: string;
  }[];
  availableFacilities: string[];
  leadTherapistSlug: string;
  sessionInformation: {
    initialDuration: string;
    followUpDuration: string;
    whatToWear: string;
    notes: string;
  };
  careDisclaimer: string;
}

export const serviceCategories = [
  "All Services",
  "Sports & Orthopaedic",
  "Spine & Posture",
  "Surgical & Neurological",
  "Active Ageing & Mobility",
] as const;

export const services: ServiceItem[] = [
  {
    slug: "sports-injury-rehabilitation",
    title: "Sports Injury Rehabilitation",
    category: "Sports & Orthopaedic",
    shortDescription:
      "Structured assessment and progressive return-to-sport loading for sprains, muscle strains, and overuse tendon conditions.",
    popular: true,
    duration: "45–60 mins",
    image: "/images/scenes/service-sports.svg",
    overview:
      "Sports Injury Rehabilitation at Crea Physio helps recreational movers, runners, and competitive athletes manage acute injuries and recurring load-related discomfort. Rather than relying solely on passive rest, we assess joint stability, force symmetry, and movement mechanics to guide a gradual, confidence-building return to training.",
    whoMayBenefit: [
      "Runners experiencing knee, Achilles, shin, or plantar heel irritation",
      "Court and field athletes managing ankle sprains or hamstring strains",
      "Swimmers, tennis players, and gym-goers with rotator cuff or elbow overload",
      "Individuals seeking structured load pacing before resuming higher-intensity training",
    ],
    therapyApproach: [
      {
        title: "Acute Symptom Settling & Education",
        detail:
          "Clarifying safe activity modifications so you remain active without aggravating irritable tissue.",
      },
      {
        title: "Strength & Tendon Capacity Progression",
        detail:
          "Graduated isometric, eccentric, and functional loading tailored to your specific sport demands.",
      },
      {
        title: "Return-to-Movement Readiness Checks",
        detail:
          "Objective hop, balance, and strength-symmetry benchmarks to inform sensible training progressions.",
      },
    ],
    availableFacilities: [
      "Dual Force-Plate Gait & Jump Assessment Mat",
      "Cable Resistance & Plyometric Rehab Zone",
      "Digital Handheld Dynamometry for Strength Symmetry",
      "Private Manual Therapy Treatment Suites",
    ],
    leadTherapistSlug: "marcus-chen",
    sessionInformation: {
      initialDuration: "60 minutes (Full biomechanical screening + initial plan)",
      followUpDuration: "45 minutes (Guided progression & manual care as indicated)",
      whatToWear: "Athletic shorts or flexible trousers, supportive trainers",
      notes:
        "Bring any relevant imaging reports or training logs if available; referrals are not mandatory for demonstration consultations.",
    },
    careDisclaimer:
      "Recovery timelines vary depending on tissue healing, injury history, and training load; our clinicians provide individualized guidance without promising guaranteed timelines or outcomes.",
  },
  {
    slug: "orthopaedic-physiotherapy",
    title: "Orthopaedic Physiotherapy",
    category: "Sports & Orthopaedic",
    shortDescription:
      "Evidence-informed care for joint stiffness, ligament injuries, osteoarthritis discomfort, and non-surgical musculoskeletal recovery.",
    popular: true,
    duration: "45–60 mins",
    image: "/images/scenes/about-clinic.svg",
    overview:
      "Orthopaedic Physiotherapy addresses conditions affecting joints, muscles, tendons, and ligaments—from shoulder impingement and hip stiffness to knee osteoarthritis and wrist sprains. Our consultations focus on improving joint comfort, muscular support, and practical daily function.",
    whoMayBenefit: [
      "Adults managing hip, knee, or shoulder joint stiffness and wear-related discomfort",
      "Individuals recovering from non-surgical fractures, dislocations, or soft-tissue sprains",
      "People noticing reduced mobility during stairs, reaching overhead, or daily walking",
      "Patients exploring conservative rehabilitation options prior to or alongside orthopaedic review",
    ],
    therapyApproach: [
      {
        title: "Joint-Specific Mobility Assessment",
        detail:
          "Evaluating active and passive range of motion alongside surrounding muscular control.",
      },
      {
        title: "Targeted Manual Mobilisation",
        detail:
          "Gentle joint glides and soft-tissue techniques aimed at easing protective stiffness.",
      },
      {
        title: "Joint-Supportive Strength Coaching",
        detail:
          "Low-impact progressive resistance using clinical reformer equipment and functional movements.",
      },
    ],
    availableFacilities: [
      "Electric High-Low Clinical Treatment Plinths",
      "Clinical Pilates Reformer Apparatus",
      "Progressive Band & Dumbbells Rehabilitation Rack",
      "Thermal & Cryotherapy Comfort Packs",
    ],
    leadTherapistSlug: "sofia-al-mansoor",
    sessionInformation: {
      initialDuration: "50–60 minutes",
      followUpDuration: "45 minutes",
      whatToWear: "Comfortable, loose clothing allowing easy access to the affected joint",
      notes:
        "Please bring recent X-ray, MRI, or specialist consultation letters if you already have them.",
    },
    careDisclaimer:
      "Orthopaedic physiotherapy supports functional improvement and symptom management; individual responses depend on joint status, consistency, and medical history.",
  },
  {
    slug: "back-pain-consultation",
    title: "Back Pain Consultation",
    category: "Spine & Posture",
    shortDescription:
      "Calm, reassuring assessment for acute lower back tightness, recurring stiffness, sciatic irritation, and movement confidence.",
    popular: true,
    duration: "45–60 mins",
    image: "/images/scenes/service-spine.svg",
    overview:
      "Back pain can feel unsettling, particularly when it interrupts sleep, sitting, or lifting. A Back Pain Consultation at Crea Physio provides an unhurried, reassuring evaluation to rule out red flags, calm sensitive tissues, and replace fear of movement with clear, achievable steps.",
    whoMayBenefit: [
      "Individuals experiencing acute lumbar muscle spasms or morning stiffness",
      "Desk workers with recurring mid- or lower-back fatigue during prolonged sitting",
      "People noticing radiating buttock or leg discomfort requiring careful movement pacing",
      "Parents, tradespeople, or active adults wanting safer bending and lifting mechanics",
    ],
    therapyApproach: [
      {
        title: "Reassuring Screening & Plain-Language Clarity",
        detail:
          "Careful neurological and movement screening with clear explanations of what is happening and why.",
      },
      {
        title: "Gentle Spine & Hip Mobility",
        detail:
          "Hands-on spinal mobilisation and hip-pelvis unloading strategies to restore comfortable motion.",
      },
      {
        title: "Graded Core & Endurance Conditioning",
        detail:
          "Practical trunk-control and hinge exercises designed to integrate effortlessly into daily life.",
      },
    ],
    availableFacilities: [
      "Private Acoustic-Damped Consultation Suites",
      "Ergonomic Seating & Workstation Simulation Desk",
      "Clinical Mat & Reformer Spine Mobility Studio",
      "Tactile & Visual Biofeedback Mirrors",
    ],
    leadTherapistSlug: "elena-vance",
    sessionInformation: {
      initialDuration: "60 minutes",
      followUpDuration: "45 minutes",
      whatToWear: "Stretchable trousers/leggings and a comfortable t-shirt",
      notes:
        "We also screen for symptoms requiring medical follow-up and coordinate with your GP when appropriate.",
    },
    careDisclaimer:
      "Consultations aim to clarify contributing mechanical and lifestyle factors and guide safe self-management; no specific cure or timeline is guaranteed.",
  },
  {
    slug: "neck-pain-consultation",
    title: "Neck Pain Consultation",
    category: "Spine & Posture",
    shortDescription:
      "Focused cervical and upper-back care for neck stiffness, screen-related tension, and movement-linked headaches.",
    popular: false,
    duration: "45 mins",
    image: "/images/scenes/service-spine.svg",
    overview:
      "Neck discomfort frequently develops alongside sustained screen use, elevated stress, or upper-thoracic stiffness. Our Neck Pain Consultation evaluates cervical joint mobility, shoulder-blade mechanics, and daily workstation demands to help ease tension gently and sustainably.",
    whoMayBenefit: [
      "Professionals noticing persistent neck tightness or upper-trapezius aching",
      "Individuals experiencing tension-type or neck-related headaches",
      "Drivers or cyclists noticing reduced head-turning comfort",
      "People recovering from mild whiplash or awkward-sleep neck stiffness",
    ],
    therapyApproach: [
      {
        title: "Cervical & Thoracic Assessment",
        detail:
          "Assessing how the neck, upper back, and shoulder girdle share load during daily tasks.",
      },
      {
        title: "Gentle Soft-Tissue & Joint Care",
        detail:
          "Calm, non-forceful cervical mobilisation and targeted myofascial release.",
      },
      {
        title: "Deep Neck & Scapular Endurance",
        detail:
          "Micro-exercises and practical desk reset habits that fit into a busy workday.",
      },
    ],
    availableFacilities: [
      "Contoured Cervical Support Treatment Plinths",
      "Ergonomic Monitor & Chair Assessment Station",
      "Biofeedback Neck Stabiliser Trainer",
      "Quiet Private Consultation Rooms",
    ],
    leadTherapistSlug: "liam-oconnor",
    sessionInformation: {
      initialDuration: "50 minutes",
      followUpDuration: "40–45 minutes",
      whatToWear: "Loose collar or sleeveless/t-shirt top so shoulders and neck are easily visible",
      notes:
        "If you experience dizziness, numbness, or severe unremitting symptoms, please inform our intake team when booking.",
    },
    careDisclaimer:
      "Clinical care is tailored to comfort and medical safety; symptom relief progresses differently for each individual.",
  },
  {
    slug: "post-surgery-rehabilitation",
    title: "Post-Surgery Rehabilitation",
    category: "Surgical & Neurological",
    shortDescription:
      "Milestone-guided recovery following knee replacement, ACL reconstruction, rotator cuff repair, or spinal procedures.",
    popular: true,
    duration: "45–60 mins",
    image: "/images/scenes/equipment-facility.svg",
    overview:
      "Post-Surgery Rehabilitation bridges hospital discharge and confident everyday living. Following your orthopaedic surgeon's protocol and tissue-healing phases, we guide gentle swelling control, safe range-of-motion restoration, gait retraining, and progressive strength rebuilding.",
    whoMayBenefit: [
      "Patients following total knee or total hip arthroplasty (joint replacement)",
      "Individuals recovering from ACL, meniscus, or ankle ligament surgery",
      "Patients after rotator cuff repair, labral surgery, or shoulder decompression",
      "Adults preparing for upcoming surgery seeking pre-habilitation strength",
    ],
    therapyApproach: [
      {
        title: "Protocol-Aligned Phase Planning",
        detail:
          "Respecting surgical weight-bearing and range precautions while maintaining safe nearby mobility.",
      },
      {
        title: "Swelling & Scar Mobility Support",
        detail:
          "Gentle oedema guidance, soft-tissue care, and confidence-building joint movement.",
      },
      {
        title: "Progressive Functional Independence",
        detail:
          "Advancing smoothly from assistive aids to symmetrical walking, stairs, and everyday strength.",
      },
    ],
    availableFacilities: [
      "Parallel Gait Training Bars & Step Platforms",
      "Clinical Pilates Reformer for Low-Load Knee/Hip Extension",
      "Digital Goniometry & Symmetry Tracking",
      "Step-Free Ground-Floor Accessible Suites",
    ],
    leadTherapistSlug: "sofia-al-mansoor",
    sessionInformation: {
      initialDuration: "60 minutes",
      followUpDuration: "45 minutes",
      whatToWear: "Loose shorts or wide-leg trousers and flat, secure footwear",
      notes:
        "Please bring your surgical discharge summary and any post-operative protocol provided by your surgeon.",
    },
    careDisclaimer:
      "Rehabilitation follows your surgical team's precautions; pacing and final functional outcomes vary by procedure and individual healing.",
  },
  {
    slug: "neurological-rehabilitation",
    title: "Neurological Rehabilitation",
    category: "Surgical & Neurological",
    shortDescription:
      "Supportive, task-oriented movement, balance, and gait retraining for stroke recovery, Parkinson's, and peripheral nerve conditions.",
    popular: false,
    duration: "60 mins",
    image: "/images/scenes/service-recovery.svg",
    overview:
      "Neurological Rehabilitation focuses on neuroplasticity, purposeful repetition, and real-world independence. In a calm, unhurried studio environment, our therapists work alongside clients and family caregivers to practise balance reactions, walking cadence, transfers, and upper-limb coordination.",
    whoMayBenefit: [
      "Adults adapting movement patterns following stroke or transient neurological events",
      "Individuals managing Parkinson's-related gait freezing, posture changes, or balance shifts",
      "Clients living with multiple sclerosis, peripheral neuropathy, or nerve palsy",
      "Caregivers seeking safe home-transfer and mobility coaching",
    ],
    therapyApproach: [
      {
        title: "Task-Specific Functional Practice",
        detail:
          "Practising meaningful movements—such as sit-to-stand transitions, turning, and reaching.",
      },
      {
        title: "Cueing & Gait Rhythm Training",
        detail:
          "Visual and rhythmic strategies to support stride length, foot clearance, and steadiness.",
      },
      {
        title: "Balance Confidence & Fatigue Pacing",
        detail:
          "Building safe reactive balance in supported environments while respecting energy levels.",
      },
    ],
    availableFacilities: [
      "Wide Parallel Bars with Non-Slip Flooring",
      "Balance Stability Pads & Obstacle Stepping Course",
      "Wheelchair-Accessible Ground-Floor Studios",
      "Caregiver Observation & Seating Area",
    ],
    leadTherapistSlug: "priya-nair",
    sessionInformation: {
      initialDuration: "60 minutes",
      followUpDuration: "60 minutes",
      whatToWear: "Comfortable everyday clothing and non-slip closed-heel shoes",
      notes:
        "Family members or support companions are always welcome to attend sessions.",
    },
    careDisclaimer:
      "Neurological rehabilitation aims to maximise safe functional capacity and independence; progress varies widely across conditions and stages.",
  },
  {
    slug: "geriatric-physiotherapy",
    title: "Geriatric Physiotherapy",
    category: "Active Ageing & Mobility",
    shortDescription:
      "Gentle strength, balance, and falls-prevention support designed to preserve confidence and independence in later life.",
    popular: false,
    duration: "45–60 mins",
    image: "/images/scenes/service-recovery.svg",
    overview:
      "Staying steady and active as we age empowers everyday freedom—from gardening and shopping to playing with grandchildren. Geriatric Physiotherapy at Crea Physio offers respectful, well-paced strength and balance conditioning tailored to bone health, joint comfort, and walking steadiness.",
    whoMayBenefit: [
      "Older adults feeling less steady on stairs, uneven pavements, or in low light",
      "Individuals managing osteoporosis, osteopenia, or age-related muscle loss",
      "Seniors recovering confidence after a recent fall or hospital stay",
      "Older adults wishing to maintain effortless sit-to-stand strength and walking stamina",
    ],
    therapyApproach: [
      {
        title: "Comprehensive Balance & Gait Check",
        detail:
          "Evaluating leg strength, stepping speed, visual-vestibular steadiness, and footwear fit.",
      },
      {
        title: "Progressive, Joint-Friendly Strength",
        detail:
          "Supported resistance training using bands, reformers, and body-weight sit-to-stand drills.",
      },
      {
        title: "Home Safety & Pacing Strategies",
        detail:
          "Practical recommendations for safe transfers, walking aids, and sustainable daily activity.",
      },
    ],
    availableFacilities: [
      "Full-Length Parallel Safety Bars",
      "Height-Adjustable Treatment Plinths & Supportive Chairs",
      "Foam Balance Pads & Step-Height Progression Blocks",
      "Calm, Accessible Step-Free Clinic Layout",
    ],
    leadTherapistSlug: "priya-nair",
    sessionInformation: {
      initialDuration: "50–60 minutes",
      followUpDuration: "45 minutes",
      whatToWear: "Everyday comfortable clothes and the walking shoes you wear most often",
      notes:
        "Please bring your current walking stick or frame if you use one so we can check its height and fit.",
    },
    careDisclaimer:
      "Programs are adapted to cardiovascular, bone, and joint health; improvements depend on regular practice and individual health status.",
  },
  {
    slug: "posture-assessment",
    title: "Posture Assessment",
    category: "Spine & Posture",
    shortDescription:
      "Detailed movement and ergonomic evaluation for desk posture, thoracic stiffness, and sustained work-from-home comfort.",
    popular: false,
    duration: "45 mins",
    image: "/images/scenes/service-spine.svg",
    overview:
      "Healthy posture isn't about forcing yourself to sit rigidly upright all day—it's about having the mobility, endurance, and workstation setup to move comfortably between positions. Our Posture Assessment combines full-body movement screening with practical workspace guidance.",
    whoMayBenefit: [
      "Remote and office professionals experiencing end-of-day shoulder or lower-back ache",
      "Students, designers, and musicians spending long hours in sustained postures",
      "Individuals curious about asymmetries, rounded shoulders, or thoracic stiffness",
      "Anyone setting up a home office seeking tailored desk and chair ergonomics",
    ],
    therapyApproach: [
      {
        title: "Dynamic Movement & Alignment Review",
        detail:
          "Observing breathing patterns, thoracic rotation, hip mobility, and resting alignment.",
      },
      {
        title: "Ergonomic Setup Coaching",
        detail:
          "Practical adjustments for chair height, screen distance, keyboard placement, and standing intervals.",
      },
      {
        title: "5-Minute Desk Mobility Toolkit",
        detail:
          "Simple, repeatable movement snacks to counteract prolonged sitting without needing equipment.",
      },
    ],
    availableFacilities: [
      "Adjustable Sit-Stand Workstation Simulation Bay",
      "Postural Grid & Video Movement Feedback Screen",
      "Thoracic Mobility Rollers & Resistance Tubing",
      "Private Assessment Suite",
    ],
    leadTherapistSlug: "liam-oconnor",
    sessionInformation: {
      initialDuration: "45–50 minutes",
      followUpDuration: "40 minutes (Optional follow-up review)",
      whatToWear: "Fitted t-shirt or athletic wear so spinal and shoulder alignment is clearly observable",
      notes:
        "Feel free to bring a photo of your current desk setup on your phone for personalised recommendations.",
    },
    careDisclaimer:
      "Posture assessments address comfort and movement variety; alignment traits vary naturally among healthy individuals.",
  },
  {
    slug: "mobility-movement-therapy",
    title: "Mobility & Movement Therapy",
    category: "Active Ageing & Mobility",
    shortDescription:
      "Whole-body joint fluidity, controlled range of motion, and mindful movement retraining for stiffness or deconditioning.",
    popular: true,
    duration: "45–60 mins",
    image: "/images/scenes/hero-rehab.svg",
    overview:
      "Mobility & Movement Therapy is designed for individuals who feel generally stiff, guarded after months of inactivity, or eager to move with greater ease and coordination. Integrating controlled articular rotations, clinical reformer work, and breath-linked control, sessions help restore fluid everyday motion.",
    whoMayBenefit: [
      "Adults feeling stiff across hips, ankles, mid-back, or shoulders",
      "Individuals returning to regular activity after illness, burnout, or sedentary periods",
      "Recreational walkers, golfers, and swimmers wanting smoother rotational mobility",
      "People seeking guided, low-impact movement confidence in a supportive clinical studio",
    ],
    therapyApproach: [
      {
        title: "Whole-Body Mobility Mapping",
        detail:
          "Identifying where joints feel restricted versus where stability is needed to support range.",
      },
      {
        title: "Controlled Active Range Training",
        detail:
          "Building usable strength at the end ranges of motion rather than passive stretching alone.",
      },
      {
        title: "Breath & Coordination Integration",
        detail:
          "Calming nervous-system guarding so movement feels smoother and less effortful.",
      },
    ],
    availableFacilities: [
      "Clinical Pilates Reformer & Cadillac Tower",
      "Open Movement Studio with Cork Mat Flooring",
      "Suspension Straps & Light Kettlebell/Band Zone",
      "Natural-Light Mobility Lab",
    ],
    leadTherapistSlug: "david-mensah",
    sessionInformation: {
      initialDuration: "55 minutes",
      followUpDuration: "45 minutes",
      whatToWear: "Flexible athletic or loungewear and grip socks or bare feet/trainers",
      notes:
        "Ideal both as a standalone movement reset or following discharge from acute injury care.",
    },
    careDisclaimer:
      "Mobility progression is guided within comfortable ranges; individual flexibility gains reflect anatomy, consistency, and training history.",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((s) => s.slug === slug);
}
