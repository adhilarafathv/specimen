export interface NavLink {
  label: string;
  href: string;
}

export interface SystemPart {
  title: string;
  description: string;
}

export interface Track {
  id: string;
  title: string;
  description: string;
  features: string[];
}

export interface MethodStep {
  number: string;
  title: string;
  description: string;
}

export interface FooterItem {
  label: string;
  value: string;
}

export interface AboutPillar {
  number: string;
  title: string;
  description: string;
}

export interface AboutContent {
  eyebrow: string;
  headline: string;
  yearsCount: string;
  yearsLabel: string;
  introduction: string;
  experienceAndJourney: string[];
  pillars: AboutPillar[];
}

export const NAV_LINKS: NavLink[] = [
  { label: "System", href: "/#system" },
  { label: "Tracks", href: "/#tracks" },
  { label: "Method", href: "/#method" },
  { label: "About", href: "/about" },
];

export const SYSTEM_PARTS: SystemPart[] = [
  {
    title: "Consistency",
    description: "Every session finished, every week. This is what compounds.",
  },
  {
    title: "Progressive overload",
    description: "Planned, measurable increases in load, reps or quality.",
  },
  {
    title: "Individual programming",
    description: "Built around your experience, schedule and equipment.",
  },
  {
    title: "Recovery",
    description: "Sleep and fatigue managed so hard training stays productive.",
  },
  {
    title: "Nutrition",
    description: "Intake set for your goal and adjusted from real trends.",
  },
  {
    title: "Accountability",
    description: "Regular check-ins so problems are caught early.",
  },
];

export const TRACKS: Track[] = [
  {
    id: "fat-loss-strength",
    title: "Fat loss + strength",
    description:
      "Lose body fat while building or keeping the strength you have earned. Lifting and nutrition direction work together.",
    features: [
      "Individual training programme",
      "Nutrition direction",
      "Progress reviews",
    ],
  },
  {
    id: "lean-bulk-strength",
    title: "Lean bulk + strength",
    description:
      "Add muscle and get stronger with controlled weight gain and structured progression.",
    features: [
      "Individual training programme",
      "Nutrition direction",
      "Progress reviews",
    ],
  },
];

export const METHOD_STEPS: MethodStep[] = [
  {
    number: "1",
    title: "Assess",
    description: "Goals, history, lifestyle and capacity.",
  },
  {
    number: "2",
    title: "Programme",
    description: "A plan built for you and your recovery.",
  },
  {
    number: "3",
    title: "Execute",
    description: "Train, eat to target, report back.",
  },
  {
    number: "4",
    title: "Adjust",
    description: "Changes made from real performance data.",
  },
];

export const FOOTER_ITEMS: FooterItem[] = [
  { label: "WhatsApp", value: "Added via application form" },
  { label: "Email", value: "coach@specimentrainingsystems.com" },
];

export const EXPERIENCE_LEVELS = [
  { id: "beginner", label: "Under 1 year (Beginner)" },
  { id: "intermediate", label: "1–3 years (Intermediate)" },
  { id: "advanced", label: "3+ years (Experienced)" },
] as const;

export const EQUIPMENT_ACCESS = [
  { id: "commercial-gym", label: "Full commercial gym" },
  { id: "home-gym", label: "Home gym (barbell, rack, dumbbells)" },
  { id: "minimal", label: "Minimal / dumbbells & bodyweight" },
] as const;

export const ACTIVITY_LEVELS = [
  { id: "sedentary", label: "Desk / mostly seated" },
  { id: "moderate", label: "Mixed / on feet part of day" },
  { id: "active", label: "Physical job / high daily steps" },
] as const;

export const ABOUT_CONTENT: AboutContent = {
  eyebrow: "About the coach",
  headline: "Five years under the bar.",
  yearsCount: "05",
  yearsLabel: "Years of dedicated strength & physique training",
  introduction:
    "I founded Specimen Training Systems to give serious lifters what I wished I had earlier: direct, structured coaching built around real mechanics, honest feedback, and repeatable progression.",
  experienceAndJourney: [
    "Over the last five years of consistent training, my own strength journey moved from chasing random high-fatigue workouts and spinning my wheels to mastering progressive overload, exercise execution, and patience across full training blocks.",
    "Hitting plateaus and recovering from overreaching taught me that discipline only compounds when training, recovery, and nutrition point in the same direction. Everything I coach today comes directly from putting in those years under the bar and tracking what actually moves the needle.",
  ],
  pillars: [
    {
      number: "01",
      title: "Coaching philosophy",
      description:
        "No copy-paste templates or guesswork. Programming is built around your biomechanics, schedule, and equipment—focused on mastering movement quality, earning every kilo on the bar, and building habits that last beyond a single 12-week block.",
    },
    {
      number: "02",
      title: "Training & fatigue management",
      description:
        "Stimulus only turns into strength and muscle when you can recover from it. Weekly set volume, proximity to failure, exercise selection, and planned deloads are calibrated to your recovery capacity so performance climbs without burning out.",
    },
    {
      number: "03",
      title: "Nutrition & accountability",
      description:
        "Nutrition targets fit your phase—structured around adequate protein, sustainable calorie control, and real-life adherence. Weekly check-ins review lift logs, bodyweight trends, and biofeedback so adjustments happen early before progress stalls.",
    },
  ],
};
