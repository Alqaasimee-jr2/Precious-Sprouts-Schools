export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface CredentialItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  icon: "award" | "heart-handshake" | "shield-check" | "trophy";
}

export interface SafeguardingPillar {
  id: string;
  title: string;
  description: string;
  icon: "lock" | "home" | "user-check" | "heart-pulse" | "phone-call";
}

export interface CommunityProgramme {
  id: string;
  badge: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  initials: string;
  role: string;
  highlight?: string;
  rating: number;
}

export interface CoreValue {
  id: string;
  title: string;
  arabicTerm: string;
  arabicScript: string;
  description: string;
  icon: "scale" | "book" | "sprout" | "shield";
}

export interface HeritagePillar {
  id: string;
  title: string;
  arabicTerm: string;
  arabicScript: string;
  description: string;
  icon: "mosque" | "book-open" | "heart-handshake" | "globe";
}

export interface FeaturePillar {
  id: string;
  title: string;
  description: string;
  accent: "sky" | "gold" | "navy" | "green";
  icon: "mosque" | "globe" | "laptop" | "leaf";
}

export interface MarqueeItem {
  english: string;
  arabic: string;
}

export interface SocialLink {
  id: "whatsapp" | "facebook" | "instagram" | "x";
  label: string;
  shortLabel: string;
  handle: string;
  href: string;
}

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://precious-sprouts-schools.vercel.app"
).replace(/\/$/, "");

export const SITE_CONFIG = {
  name: "Precious Sprouts Schools",
  shortName: "Precious Sprouts",
  tagline: "Nurturing Sprouts into Global Leaders",
  eyebrow: "Islamic · Nigerian · 21st Century",
  heroSubtitle:
    "Never choose between faith and academic excellence — raising confident, compassionate, and capable young leaders from Crèche to Senior Secondary with inclusive support and accessible fees.",
  motto: "Sprouting Graciously",
  mottoExpanded: "Sprouting Graciously into Leaders of Tomorrow",
  arabicMotto: "إنبات بكل رقي",
  arabicTagline: "اكتساب العلم",
  arabicTaglineMeaning: "Seeking Knowledge",
  philosophyQuote:
    "A school that knows where it comes from is a school that knows where it's going.",
  establishedNote: "15+ Years of Trusted Islamic & Academic Excellence",
  domain: "precioussproutsschools.com.ng",
  siteUrl: SITE_URL,
  locale: "en_NG",
  address: {
    street: "53, Oduduwa Street, Governor Road",
    locality: "Ikotun",
    region: "Lagos State",
    country: "Nigeria",
    countryCode: "NG",
    full: "53, Oduduwa Street, Governor Road, Ikotun, Lagos State, Nigeria",
    short: "53, Oduduwa Street, Governor Road, Ikotun, Lagos",
    nearestBusStop: "Governor Road, Ikotun (accessible via BRT and private vehicles)",
    geo: {
      latitude: 6.5443,
      longitude: 3.2638,
    },
    mapsUrl: "https://maps.google.com/?q=53+Oduduwa+Street+Ikotun+Lagos",
    mapsEmbedQuery: "53+Oduduwa+Street+Governor+Road+Ikotun+Lagos+Nigeria",
  },
  contact: {
    phoneDisplay: "0806 008 9905",
    phoneRaw: "08060089905",
    phoneE164: "+2348060089905",
    whatsappNumber: "2348060089905",
    whatsappUrl: "https://wa.me/2348060089905",
    email: "preciousproutedu@gmail.com",
    formspreeEndpoint: "https://formspree.io/f/mjgaleqo",
    externalEvaluationUrl: "https://bit.ly/reg_evaluation",
    hours: "Mon – Fri: 7:30 AM – 3:30 PM",
    responseSla: "We respond to all enquiries within 24 hours on school days, in shaa Allah.",
  },
  palette: {
    navy: "#0B4EA2",
    navyDark: "#072A5E",
    gold: "#D4A12A",
    sky: "#6EC1F6",
    green: "#0284C7",
    ivory: "#FAFBFD",
    surface: "#FAFBFD",
  },
  art: {
    heroStudent: "/images/art/hero-student-chibi.webp",
    chibiBoarding: "/images/art/chibi-boarding.webp",
    chibiQuran: "/images/art/chibi-quran.webp",
    chibiSports: "/images/art/chibi-sports.webp",
    arabesque: "/images/art/arabesque-navy-gold.webp",
    ogBanner: "/images/og-banner.jpg",
    crest: "/icons/crest-512.png",
  },
  photos: {
    campus: "/images/campus/school-campus.webp",
    classroom: "/images/campus/classroom.webp",
    classActivity: "/images/campus/class.webp",
    mosquePrayers: "/images/campus/mosque-and-kids-praying.webp",
    staffGroup: "/images/campus/teacher-group.webp",
  },
} as const;

export function buildWhatsAppUrl(message?: string): string {
  if (!message) {
    return SITE_CONFIG.contact.whatsappUrl;
  }
  return `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    shortLabel: "WA",
    handle: "0806 008 9905",
    href: "https://wa.me/2348060089905",
  },
  {
    id: "instagram",
    label: "Instagram",
    shortLabel: "IG",
    handle: "@precious_sprouts_school",
    href: "https://www.instagram.com/precious_sprouts_school",
  },
  {
    id: "facebook",
    label: "Facebook",
    shortLabel: "FB",
    handle: "Precious Sprouts Schools",
    href: "https://www.facebook.com/share/v/1Pi8NrBVXu/",
  },
];

export const STORY_PARAGRAPHS: string[] = [
  "Located in the heart of Ikotun, Lagos, Precious Sprouts Schools is a LEAMSP-accredited Islamic educational institution dedicated to strong academic foundations and moral uprightness at accessible fees. We provide a balanced curriculum that integrates rigorous 21st-century education with deep-rooted Islamic values, ensuring our students grow into confident, God-fearing leaders of tomorrow.",
  "Over more than 15 years of trusted service to Lagos families, we have grown from a modest nursery into a consolidated learning community spanning Crèche, Nursery, Primary, Junior Secondary, and Senior Secondary schools — complete with safe, 24/7 supervised boarding facilities for our secondary students and inclusive, dyslexia-aware guidance led by PGDE-trained educators.",
  "At Precious Sprouts, we partner closely with every family. Every child who walks through our gates is a precious sprout, and it is our sacred trust to nurture them with knowledge, faith, safeguarding care, and love until they flourish.",
];

export const VISION_MISSION = {
  vision: {
    title: "Our Vision",
    body: "To be the premier Islamic educational institution in Lagos, recognised nationally for producing well-rounded, innovative, morally grounded, and globally competitive leaders who excel in every sphere of life.",
  },
  mission: {
    title: "Our Mission",
    body: "To provide a highly conducive, safe, and inspiring learning environment where skilled, inclusive educators use modern Islamic pedagogical approaches to nurture academic excellence and exceptional character in every student.",
  },
} as const;

export const KEY_STATS: StatItem[] = [
  {
    value: 15,
    suffix: "+",
    label: "Years of Excellence",
    sublabel: "Trusted by Ikotun & Lagos families",
  },
  {
    value: 800,
    suffix: "+",
    label: "Learners Nurtured",
    sublabel: "From Crèche to Senior Secondary",
  },
  {
    value: 20,
    suffix: "+",
    label: "Clubs & Skills",
    sublabel: "STEM, Quran, sports & vocational crafts",
  },
  {
    value: 4,
    suffix: "",
    label: "School Houses",
    sublabel: "Abu Bakr, Umar, Uthman & Ali",
  },
];

export const HONOURS_AND_CREDENTIALS: CredentialItem[] = [
  {
    id: "leamsp-accredited",
    badge: "Accredited Network",
    title: "LEAMSP Accredited Member",
    description:
      "Proud member of the League of Muslim School Proprietors, upholding verified Islamic and academic standards in Lagos.",
    icon: "award",
  },
  {
    id: "inclusive-dyslexia-support",
    badge: "Every Child Seen",
    title: "Inclusive & Dyslexia-Aware Support",
    description:
      "Thoughtful, individualised guidance led by PGDE-trained educators who recognise and support diverse learning styles.",
    icon: "heart-handshake",
  },
  {
    id: "fifteen-years-ikotun",
    badge: "Proven Continuity",
    title: "15+ Years Trusted in Ikotun",
    description:
      "Over fifteen years of steady growth from Crèche and Nursery through Primary, JSS, and Senior Secondary.",
    icon: "shield-check",
  },
  {
    id: "annual-rer",
    badge: "Signature Honour",
    title: "Annual Recognize, Encourage, Reward (RER)",
    description:
      "Signature annual honour celebration rewarding Quranic mastery, academic discipline, and leadership character.",
    icon: "trophy",
  },
];

export const SAFEGUARDING_PILLARS: SafeguardingPillar[] = [
  {
    id: "controlled-gate",
    title: "Controlled Gate & Verified Pick-Up",
    description:
      "Gated campus access, visitor sign-in, and verified parent or authorised guardian collection at dismissal.",
    icon: "lock",
  },
  {
    id: "supervised-boarding",
    title: "24/7 Supervised Boarding Hostels",
    description:
      "Dedicated house parents and matrons overseeing pastoral care, five daily prayers, halal meals, and evening prep.",
    icon: "home",
  },
  {
    id: "staff-vetting",
    title: "Staff Vetting & Child-Welfare Standards",
    description:
      "Thorough conduct vetting and ongoing child-welfare orientation for every educator and campus support staff member.",
    icon: "user-check",
  },
  {
    id: "first-aid",
    title: "On-Site First Aid & Health Care",
    description:
      "Prompt first-aid care, attentive health monitoring, and immediate parent notification whenever a child needs attention.",
    icon: "heart-pulse",
  },
  {
    id: "head-escalation",
    title: "Direct Head of School Escalation",
    description:
      "Direct, transparent communication and access to Madam Gbadamosi-Falade for any safeguarding or family concern.",
    icon: "phone-call",
  },
];

export const COMMUNITY_PROGRAMMES: CommunityProgramme[] = [
  {
    id: "morning-open-days",
    badge: "Open to All Families",
    title: "Precious Sprouts Morning Visits & Open Days",
    description:
      "Experience a real Precious Sprouts morning — meet Madam Gbadamosi-Falade, step into a live class, tour our mosque and labs, and ask us anything.",
    href: "/contact?topic=tour",
    ctaLabel: "Book a Morning Visit",
  },
  {
    id: "holiday-coaching-quran",
    badge: "Seasonal Programme",
    title: "Holiday Coaching & Quran / Hifz Circles",
    description:
      "Engaging school-break academic coaching, phonics boosters, and Quran Tajweed & memorisation circles welcoming Ikotun families.",
    href: "/contact?topic=admissions",
    ctaLabel: "Enquire About Holiday Coaching",
  },
  {
    id: "steam-workshops",
    badge: "Hands-On Discovery",
    title: "STEAM, Coding & Practical Life-Skills Workshops",
    description:
      "Seasonal recycling innovation challenges, beginner coding sessions, and creative craft workshops open to enrolled and prospective young learners.",
    href: "/contact?topic=tour",
    ctaLabel: "Register Family Interest",
  },
];

export const FEATURE_PILLARS: FeaturePillar[] = [
  {
    id: "islamic-values",
    title: "Islamic Values",
    description:
      "Guided by faith, Quranic literacy, and strong moral character woven into every lesson.",
    accent: "sky",
    icon: "mosque",
  },
  {
    id: "african-heritage",
    title: "African Heritage",
    description:
      "Multilingual, proud Nigerian and African identity blending cultural warmth with global excellence.",
    accent: "gold",
    icon: "globe",
  },
  {
    id: "modern-tech",
    title: "21st-Century Tech",
    description:
      "Dedicated computer labs, coding clubs, digital tools, and project-based STEM learning.",
    accent: "navy",
    icon: "laptop",
  },
  {
    id: "inclusive-care",
    title: "Inclusive & Safe Campus",
    description:
      "Dyslexia-aware individualised teaching inside a clean, safeguarded learning sanctuary.",
    accent: "sky",
    icon: "leaf",
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    id: "discipline",
    title: "Discipline",
    arabicTerm: "Inzibat",
    arabicScript: "انضباط",
    description:
      "Self-control, personal responsibility, and ordered conduct in every sphere of school life.",
    icon: "scale",
  },
  {
    id: "excellence",
    title: "Excellence",
    arabicTerm: "Itqan",
    arabicScript: "إتقان",
    description:
      "Pursuing the highest standards of craftsmanship and mastery — both academically and spiritually.",
    icon: "book",
  },
  {
    id: "character",
    title: "Character",
    arabicTerm: "Akhlaq",
    arabicScript: "أخلاق",
    description:
      "Cultivating integrity, empathy, humility, and refined Islamic manners in every environment.",
    icon: "sprout",
  },
  {
    id: "safety",
    title: "Safety",
    arabicTerm: "Aman",
    arabicScript: "أمان",
    description:
      "Maintaining a physically, spiritually, and emotionally secure sanctuary for every learner.",
    icon: "shield",
  },
];

export const HERITAGE_PILLARS: HeritagePillar[] = [
  {
    id: "faith",
    title: "Faith",
    arabicTerm: "Imaan",
    arabicScript: "إيمان",
    description:
      "Tarbiyah-centred education firmly anchored in the Quran and authentic Sunnah.",
    icon: "mosque",
  },
  {
    id: "knowledge",
    title: "Knowledge",
    arabicTerm: "Ilm",
    arabicScript: "علم",
    description:
      "Rigorous academics uniting the Nigerian curriculum with global 21st-century benchmarks.",
    icon: "book-open",
  },
  {
    id: "character",
    title: "Character",
    arabicTerm: "Akhlaq",
    arabicScript: "أخلاق",
    description:
      "Integrity, discipline, respect for elders, and compassion modelled daily by staff and students.",
    icon: "heart-handshake",
  },
  {
    id: "service",
    title: "Service",
    arabicTerm: "Khidmah",
    arabicScript: "خدمة",
    description:
      "Community outreach, sanitation stewardship, and giving back to society with gratitude.",
    icon: "globe",
  },
];

export const MARQUEE_ITEMS: MarqueeItem[] = [
  { english: "Islamic Values & Tarbiyah", arabic: "التربية الإسلامية" },
  { english: "Sprouting Graciously", arabic: "إنبات بكل رقي" },
  { english: "LEAMSP Accredited Member", arabic: "عضو معتمد" },
  { english: "21st-Century STEM & ICT", arabic: "العلوم والتقنية" },
  { english: "Seeking Knowledge", arabic: "اكتساب العلم" },
  { english: "Safe JSS & SSS Boarding", arabic: "السكن الداخلي الآمن" },
  { english: "Recognize, Encourage, Reward", arabic: "التقدير والتشجيع" },
  { english: "Inclusive & Caring Teaching", arabic: "الرعاية الشاملة" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "fatima-abubakar",
    quote:
      "The balance of rigorous academics and Islamic values is exactly what I wanted for my daughter. She has grown tremendously in character and academic confidence.",
    author: "Fatima Abubakar",
    initials: "FA",
    role: "Primary School Parent · SS2 Alumni Parent",
    rating: 5,
  },
  {
    id: "musa-idris",
    quote:
      "My son boards here for JSS and we have complete peace of mind. The staff treat them with such warmth, and the results speak for themselves — 9 A's in BECE.",
    author: "Mr. Musa Idris",
    initials: "MI",
    role: "JSS Boarding Parent",
    highlight: "9 A's in BECE",
    rating: 5,
  },
  {
    id: "hajiya-amina",
    quote:
      "Precious Sprouts has a rare quality — they actually know every child by name. The teachers are exceptional and the extracurricular programmes are outstanding.",
    author: "Hajiya Amina",
    initials: "HA",
    role: "Parent of 3 Students",
    rating: 5,
  },
];
