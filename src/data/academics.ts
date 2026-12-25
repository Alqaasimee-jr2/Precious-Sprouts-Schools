export type WingId = "creche-nursery" | "primary" | "jss" | "sss";

export interface AcademicWing {
  id: WingId;
  name: string;
  shortName: string;
  ageRange: string;
  minAge: number;
  maxAge: number;
  boardingAvailable: boolean;
  tagline: string;
  summary: string;
  chibiImage: string;
  chibiAlt: string;
  campusPhoto: string;
  campusPhotoAlt: string;
  themeBg: string;
  themeBorder: string;
  themeAccent: string;
  admissionOptionValue: string;
  subjects: string[];
  highlights: Array<{
    title: string;
    detail: string;
  }>;
}

export interface SpecialFocusArea {
  id: string;
  title: string;
  description: string;
  icon: "laptop" | "mosque" | "globe" | "flask" | "trophy" | "leaf";
}

export interface PathwayRecommendation {
  wing: AcademicWing;
  boardingNote: string;
  suggestedOption: string;
  admissionsQueryHref: string;
}

export const ACADEMIC_WINGS: AcademicWing[] = [
  {
    id: "creche-nursery",
    name: "Crèche & Nursery",
    shortName: "Early Years",
    ageRange: "Ages 1–4",
    minAge: 1,
    maxAge: 4,
    boardingAvailable: false,
    tagline: "Joyful Montessori play, phonics & early Quranic love",
    summary:
      "Our early childhood programme lays the warm, unhurried foundation for lifelong curiosity. Recognising that young sprouts learn best through guided exploration and play, we blend Montessori-inspired discovery with early phonics and gentle Islamic nurturing from day one.",
    chibiImage: "/images/art/chibi-creche.webp",
    chibiAlt: "Precious Sprouts Crèche and Nursery early learner in a sunlit Montessori playroom",
    campusPhoto: "/images/campus/class.webp",
    campusPhotoAlt: "Colourful Nursery and Crèche learning tables and literacy charts at Precious Sprouts Schools",
    themeBg: "bg-[#EEF7FF]",
    themeBorder: "border-[#6EC1F6]/50",
    themeAccent: "text-[#0B4EA2]",
    admissionOptionValue: "nursery",
    subjects: [
      "Play-Based Learning",
      "Quran Stories",
      "Early Phonics",
      "Numeracy Foundations",
      "Social & Practical Skills",
      "Arts & Crafts",
      "Arabic Basics",
    ],
    highlights: [
      {
        title: "Early Childhood Development",
        detail: "Fostering cognitive, motor, and social skills in a safe, affectionate Islamic environment.",
      },
      {
        title: "Play-Based Discovery",
        detail: "Core concepts introduced through Montessori materials, Islamic storytelling, rhymes, and sensory play.",
      },
      {
        title: "Quran & Arabic from Age 3",
        detail: "Age-appropriate introduction to Quran recitation, daily du'as, and Arabic letters.",
      },
      {
        title: "Structured Phonics & Reading",
        detail: "Systematic phonics and early numeracy to build joyful confidence before Primary.",
      },
    ],
  },
  {
    id: "primary",
    name: "Primary School",
    shortName: "Primary",
    ageRange: "Ages 5–10",
    minAge: 5,
    maxAge: 10,
    boardingAvailable: false,
    tagline: "Strong academic mastery, multilingualism & deep character",
    summary:
      "In the Primary wing, students build strong analytical reasoning, fluent communication, and mental arithmetic alongside deep Islamic character. Our integrated timetable pairs rigorous core subjects with ICT literacy, creative arts, and Nigerian & Arabic languages.",
    chibiImage: "/images/art/chibi-primary.webp",
    chibiAlt: "Precious Sprouts Primary student holding a golden globe beside an abacus",
    campusPhoto: "/images/campus/upper-primary.webp",
    campusPhotoAlt: "Upper primary students learning inside their Precious Sprouts classroom",
    themeBg: "bg-white",
    themeBorder: "border-[#0B4EA2]/15",
    themeAccent: "text-[#0B4EA2]",
    admissionOptionValue: "primary",
    subjects: [
      "Mathematics",
      "English Language",
      "Basic Science",
      "Social Studies",
      "Islamic Studies",
      "Arabic",
      "Yoruba / Hausa",
      "Computer Studies",
      "Creative Arts",
    ],
    highlights: [
      {
        title: "Core Academic Mastery",
        detail: "Strong emphasis on Mathematics, English comprehension, Basic Science, and quantitative reasoning.",
      },
      {
        title: "Creativity & Digital Discovery",
        detail: "Creative arts, mental abacus practice, and hands-on ICT literacy for innovative thinking.",
      },
      {
        title: "Multilingual Timetable",
        detail: "English, Yoruba/Hausa, and Arabic embedded weekly to build confident cultural communicators.",
      },
      {
        title: "Continuous Assessment",
        detail: "Regular evaluations and attentive teacher mentoring to give every child personalised support.",
      },
    ],
  },
  {
    id: "jss",
    name: "Junior Secondary (JSS 1–3)",
    shortName: "Junior Secondary",
    ageRange: "Ages 11–13",
    minAge: 11,
    maxAge: 13,
    boardingAvailable: true,
    tagline: "Leadership, STEM labs, BECE distinction & structured boarding",
    summary:
      "Junior Secondary marks an exciting transition into independent scholarship and leadership. We deepen mastery across sciences, technology, humanities, and Islamic studies while nurturing critical thinking, public speaking, and personal responsibility — with safe boarding available.",
    chibiImage: "/images/art/chibi-jss.webp",
    chibiAlt: "Precious Sprouts Junior Secondary student conducting a STEM experiment in the lab",
    campusPhoto: "/images/campus/olumo-rock-trip-4285.webp",
    campusPhotoAlt: "Precious Sprouts Junior Secondary and Primary students on the Olumo Rock excursion",
    themeBg: "bg-[#E6F2FE]",
    themeBorder: "border-[#0284C7]/35",
    themeAccent: "text-[#0B4EA2]",
    admissionOptionValue: "jss",
    subjects: [
      "Mathematics",
      "English Language",
      "Basic Technology",
      "Business Studies",
      "Islamic Studies",
      "Arabic",
      "Civic Education",
      "Computer Science",
      "Agricultural Science",
    ],
    highlights: [
      {
        title: "BECE Distinction Prep",
        detail: "Comprehensive preparation for the Basic Education Certificate Examination (including 9 A's achievers).",
      },
      {
        title: "Leadership & Responsibility",
        detail: "Prefect system, house roles, and club leadership cultivating integrity and service.",
      },
      {
        title: "Critical Thinking & STEM",
        detail: "Hands-on laboratory work, recycling STEAM challenges, debates, and analytical projects.",
      },
      {
        title: "Optional Boarding Programme",
        detail: "Safe, structured, 24/7 supervised Islamic residential life tailored for young adolescents.",
      },
    ],
  },
  {
    id: "sss",
    name: "Senior Secondary (SSS 1–3)",
    shortName: "Senior Secondary",
    ageRange: "Ages 14–16",
    minAge: 14,
    maxAge: 16,
    boardingAvailable: true,
    tagline: "NECO & university readiness, career streaming & global competence",
    summary:
      "Our Senior Secondary wing equips young men and women to excel in national secondary examinations, JAMB, and university admission — stepping confidently into leading Nigerian and international institutions with unshakeable Islamic values and 21st-century digital fluency.",
    chibiImage: "/images/art/chibi-sss-robotics.webp",
    chibiAlt: "Precious Sprouts Senior Secondary student building a robotics project in the ICT lab",
    campusPhoto: "/images/campus/olumo-rock-trip-4294.webp",
    campusPhotoAlt: "Senior Secondary scholars proudly dressed in Precious Sprouts Schools uniform",
    themeBg: "bg-[#FDF8EB]",
    themeBorder: "border-[#D4A12A]/40",
    themeAccent: "text-[#0B4EA2]",
    admissionOptionValue: "sss",
    subjects: [
      "Physics, Chemistry & Biology",
      "Mathematics",
      "English Language",
      "Economics",
      "Government",
      "Islamic Studies",
      "Arabic",
      "ICT & Coding",
      "Commerce",
      "Literature-in-English",
    ],
    highlights: [
      {
        title: "Exam & Academic Distinction",
        detail: "Focused preparation for national secondary examinations powered by intensive coaching, mock tests, and continuous progress tracking.",
      },
      {
        title: "Focused Subject Streaming",
        detail: "Dedicated Science, Arts, and Commercial pathways backed by individual career counselling.",
      },
      {
        title: "University & JAMB Readiness",
        detail: "JAMB CBT preparation, scholarship guidance, and tertiary transition mentorship.",
      },
      {
        title: "Structured Boarding Life",
        detail: "Distraction-free evening prep halls, 24/7 pastoral mentoring, weekly parent reports, and daily Quran circles.",
      },
    ],
  },
];

export const BOARDING_FEATURES: string[] = [
  "Comfortable dormitories with 24/7 security and dedicated pastoral supervision",
  "Three nutritious halal meals daily plus wholesome snacks and dietary care",
  "Supervised daily evening prep (quiet study halls) for exam excellence",
  "Five daily congregational prayers (Fajr through Isha) plus Quran & Tahajjud circles",
  "Weekend sports, inter-house recreation, and structured rest",
  "On-site first aid, health monitoring, school counselling, and pastoral mentoring",
  "Weekly parent communication reports for complete peace of mind",
];

export const SPECIAL_FOCUS_AREAS: SpecialFocusArea[] = [
  {
    id: "stem-lab",
    title: "Computer & STEM Lab",
    description:
      "Equipped computer lab with coding instruction and hands-on science experimentation from Primary upwards.",
    icon: "laptop",
  },
  {
    id: "islamic-arabic",
    title: "Islamic Studies & Arabic",
    description:
      "Quran memorisation (Hifz), Tajweed, Tafseer, Hadith studies, and full Arabic programmes integrated across all levels.",
    icon: "mosque",
  },
  {
    id: "inclusive-support",
    title: "Inclusive & Dyslexia-Aware Support",
    description:
      "Individualised, patient guidance led by PGDE-trained educators who recognise diverse learning styles and help every child thrive.",
    icon: "globe",
  },
  {
    id: "pbl",
    title: "Project-Based & Multilingual Learning",
    description:
      "English, Yoruba, Hausa, and Arabic alongside real-world STEAM challenges, recycling showcases, and entrepreneurship weeks.",
    icon: "flask",
  },
  {
    id: "competitions",
    title: "Annual RER & Academic Honours",
    description:
      "Annual Recognize, Encourage, Reward (RER) celebrations, inter-school Olympiads, spelling bees, and debate contests.",
    icon: "trophy",
  },
  {
    id: "green-earth",
    title: "LEAMSP Standards & Eco Stewardship",
    description:
      "Verified Islamic and academic standards as a LEAMSP member, paired with campus sanitation days and eco-club leadership.",
    icon: "leaf",
  },
];

export function recommendWing(age: number, wantsBoarding: boolean): PathwayRecommendation {
  const clampedAge = Math.max(1, Math.min(18, Math.round(age)));
  let wing: AcademicWing;

  if (clampedAge <= 4) {
    wing = ACADEMIC_WINGS[0];
  } else if (clampedAge <= 10) {
    wing = ACADEMIC_WINGS[1];
  } else if (clampedAge <= 13) {
    wing = ACADEMIC_WINGS[2];
  } else {
    wing = ACADEMIC_WINGS[3];
  }

  let suggestedOption = wing.admissionOptionValue;
  if (clampedAge <= 2) {
    suggestedOption = "creche";
  } else if (wantsBoarding && wing.boardingAvailable) {
    suggestedOption = `${wing.id}-boarding`;
  }

  const boardingNote = wantsBoarding
    ? wing.boardingAvailable
      ? `Safe, 24/7 supervised boarding is available for ${wing.name} students.`
      : `Boarding begins in Junior Secondary (Age 11+). For age ${clampedAge}, we offer our nurturing Day Programme in ${wing.name}.`
    : `Available as a full Day Programme (Mon–Fri, 7:30 AM – 3:30 PM)${wing.boardingAvailable ? ", with optional Boarding also available." : "."}`;

  const params = new URLSearchParams({
    level: suggestedOption,
    age: String(clampedAge),
  });

  return {
    wing,
    boardingNote,
    suggestedOption,
    admissionsQueryHref: `/admissions?${params.toString()}#inquiry-form`,
  };
}
