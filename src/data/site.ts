export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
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
    "Where Islamic values, African heritage, and cutting-edge education converge — raising confident, compassionate, and capable young leaders from Crèche to Senior Secondary.",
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
    phoneDisplay: "0809 939 7370",
    phoneRaw: "08099397370",
    phoneE164: "+2348099397370",
    whatsappNumber: "2348099397370",
    whatsappUrl: "https://wa.me/2348099397370",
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
    href: SITE_CONFIG.contact.whatsappUrl,
  },
];

export const STORY_PARAGRAPHS: string[] = [
  "Located in the heart of Ikotun, Lagos, Precious Sprouts Schools is a premier Islamic educational institution dedicated to academic excellence and moral uprightness. We provide a balanced curriculum that integrates rigorous Western education with deep-rooted Islamic values, ensuring our students grow into well-rounded, God-fearing leaders of tomorrow.",
  "Over more than 15 years of trusted service to Lagos families, we have grown from a modest nursery into a consolidated learning community spanning Crèche, Nursery, Primary, Junior Secondary, and Senior Secondary schools — complete with safe, structured boarding facilities for our secondary students.",
  "At Precious Sprouts, we do not simply teach; we inspire, mentor, and build principled young leaders. Every child who walks through our gates is a precious sprout, and it is our sacred trust to nurture them with knowledge, faith, and love until they flourish.",
];

export const VISION_MISSION = {
  vision: {
    title: "Our Vision",
    body: "To be the premier Islamic educational institution in Lagos, recognised nationally for producing well-rounded, innovative, morally grounded, and globally competitive leaders who excel in every sphere of life.",
  },
  mission: {
    title: "Our Mission",
    body: "To provide a highly conducive, safe, and inspiring learning environment where skilled educators use modern Islamic pedagogical approaches to nurture academic excellence and exceptional character in every student.",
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
    label: "Students Enrolled",
    sublabel: "From Crèche to Senior Secondary",
  },
  {
    value: 96,
    suffix: "%",
    label: "WAEC & NECO Distinction",
    sublabel: "Consistent external exam mastery",
  },
  {
    value: 20,
    suffix: "+",
    label: "Clubs & Activities",
    sublabel: "STEM, Quran, sports & vocational life skills",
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
    id: "green-campus",
    title: "Clean & Caring Campus",
    description:
      "A clean, safe, eco-conscious learning sanctuary nurturing responsible stewards of tomorrow.",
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
  { english: "African Heritage Pride", arabic: "التراث الأفريقي" },
  { english: "21st-Century STEM & ICT", arabic: "العلوم والتقنية" },
  { english: "Seeking Knowledge", arabic: "اكتساب العلم" },
  { english: "Safe JSS & SSS Boarding", arabic: "السكن الداخلي الآمن" },
  { english: "Recognize, Encourage, Reward", arabic: "التقدير والتشجيع" },
  { english: "Multilingual Excellence", arabic: "التميز اللغوي" },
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
