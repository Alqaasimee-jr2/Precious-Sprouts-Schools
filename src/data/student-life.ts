export interface ClubItem {
  id: string;
  name: string;
  category: "Sports & Fitness" | "STEM & Media" | "Faith & Arts" | "Vocational Life Skills";
  description: string;
  icon:
    | "trophy"
    | "theater"
    | "newspaper"
    | "flask"
    | "leaf"
    | "palette"
    | "code"
    | "book-open"
    | "shield"
    | "utensils"
    | "scissors";
}

export interface SchoolHouse {
  id: "blue" | "red" | "yellow";
  name: string;
  motto: string;
  colorHex: string;
  bgClass: string;
  description: string;
  image: string;
  alt: string;
}

export interface BoardingScheduleSlot {
  time: string;
  title: string;
  description: string;
  category: "spiritual" | "academic" | "wellness" | "recreation";
}

export interface CampusMosaicItem {
  id: string;
  label: string;
  title: string;
  image: string;
  alt: string;
  span?: "tall" | "wide" | "default";
}

export interface SchoolTradition {
  id: string;
  title: string;
  tag: string;
  description: string;
  image: string;
  alt: string;
}

export const STUDENT_CLUBS: ClubItem[] = [
  {
    id: "football",
    name: "Football Club",
    category: "Sports & Fitness",
    description:
      "Structured coaching, teamwork, and inter-house football fixtures for all age brackets.",
    icon: "trophy",
  },
  {
    id: "taekwondo",
    name: "Taekwondo Club",
    category: "Sports & Fitness",
    description:
      "Martial arts discipline, physical agility, confidence, and choreographed Sports Fest displays.",
    icon: "shield",
  },
  {
    id: "drama-debate",
    name: "Drama & Debate Society",
    category: "Faith & Arts",
    description:
      "Public speaking, persuasive debate, educational drama, and Model UN representation.",
    icon: "theater",
  },
  {
    id: "junior-journalists",
    name: "Junior Journalists",
    category: "STEM & Media",
    description:
      "School newsletter reporting, interviewing, and ethical media storytelling for young writers.",
    icon: "newspaper",
  },
  {
    id: "science-club",
    name: "Science & STEAM Club",
    category: "STEM & Media",
    description:
      "Hands-on experiments, recycling innovation builds, science fairs, and inter-school Olympiads.",
    icon: "flask",
  },
  {
    id: "coding-club",
    name: "Coding & Robotics Club",
    category: "STEM & Media",
    description:
      "Scratch programming, Python fundamentals, and practical digital design guided by our ICT team.",
    icon: "code",
  },
  {
    id: "quran-circle",
    name: "Quran & Halaqah Circle",
    category: "Faith & Arts",
    description:
      "Daily Hifz memorisation circles, Tajweed refinement, and character-building Islamic reflections.",
    icon: "book-open",
  },
  {
    id: "arts-crafts",
    name: "Arts & Arabic Calligraphy",
    category: "Faith & Arts",
    description:
      "Painting, Islamic geometric patterns, Arabic calligraphy, and expressive craft workshops.",
    icon: "palette",
  },
  {
    id: "eco-club",
    name: "Eco / Green Earth Club",
    category: "Faith & Arts",
    description:
      "Campus gardening, sanitation stewardship, recycling drives, and environmental care.",
    icon: "leaf",
  },
  {
    id: "catering-cooking",
    name: "Catering & Home Economics",
    category: "Vocational Life Skills",
    description:
      "Practical halal nutrition, culinary preparation, kitchen hygiene, and entrepreneurship skills.",
    icon: "utensils",
  },
  {
    id: "tailoring-fashion",
    name: "Tailoring & Fashion Design",
    category: "Vocational Life Skills",
    description:
      "Hands-on sewing, garment design, and modest fashion craftsmanship for self-reliance.",
    icon: "scissors",
  },
];

export const SCHOOL_HOUSES: SchoolHouse[] = [
  {
    id: "blue",
    name: "Blue House",
    motto: "Wisdom, Calm & Determination",
    colorHex: "#003366",
    bgClass: "bg-[#003366]",
    description:
      "Known for disciplined teamwork, tactical relay finishes, and proud sportsmanship across track and field events.",
    image: "/images/campus/blue-house.webp",
    alt: "Blue House students marching in unity during Inter-House Sports Fest",
  },
  {
    id: "red",
    name: "Red House",
    motto: "Courage, Energy & Resilience",
    colorHex: "#B91C1C",
    bgClass: "bg-[#B91C1C]",
    description:
      "Fierce competitors with unstoppable spirit, vibrant house marches, and standout athletic performances.",
    image: "/images/campus/red-house.webp",
    alt: "Red House participants displaying team pride at Sports Fest",
  },
  {
    id: "yellow",
    name: "Yellow House",
    motto: "Radiance, Excellence & Unity",
    colorHex: "#D4AF37",
    bgClass: "bg-[#D4AF37]",
    description:
      "Radiating warmth and golden determination in track sprints, long jump, and spirited inter-house cheers.",
    image: "/images/campus/yellow-house.webp",
    alt: "Yellow House students cheering and competing at Precious Sprouts Sports Fest",
  },
];

export const BOARDING_DAILY_SCHEDULE: BoardingScheduleSlot[] = [
  {
    time: "5:00 AM",
    title: "Fajr Prayer & Morning Quran",
    description:
      "Waking up with remembrance of Allah — congregational Fajr prayer and morning Adhkar in the school mosque.",
    category: "spiritual",
  },
  {
    time: "6:30 AM",
    title: "Breakfast & Morning Prep",
    description:
      "Wholesome halal breakfast, dormitory tidiness, personal hygiene, and neat uniform inspection.",
    category: "wellness",
  },
  {
    time: "7:30 AM",
    title: "Morning Assembly",
    description:
      "Whole-school assembly, Quran recitation, du'a, school announcements, and daily words of motivation.",
    category: "spiritual",
  },
  {
    time: "8:00 AM – 2:30 PM",
    title: "Academic Classes & Dhuhr Prayer",
    description:
      "Focused classroom lessons, science and ICT lab practicals, Islamic studies, and congregational Dhuhr prayer.",
    category: "academic",
  },
  {
    time: "2:30 PM",
    title: "Lunch & Midday Rest",
    description:
      "Nourishing freshly prepared halal lunch followed by a restorative afternoon siesta (Qailulah).",
    category: "wellness",
  },
  {
    time: "3:45 PM",
    title: "Asr Prayer & Clubs / Sports",
    description:
      "Congregational Asr prayer followed by football, taekwondo, coding, drama, eco club, and vocational skills.",
    category: "recreation",
  },
  {
    time: "5:30 PM",
    title: "Quran Halaqah & Refresh",
    description:
      "Guided Hifz revision, Tajweed coaching circles, and freshening up ahead of sunset.",
    category: "spiritual",
  },
  {
    time: "6:45 PM",
    title: "Maghrib Prayer & Dinner",
    description:
      "Congregational Maghrib prayer followed by warm communal dinner in the dining hall.",
    category: "wellness",
  },
  {
    time: "7:30 PM",
    title: "Supervised Evening Prep",
    description:
      "Quiet, tutor-supervised homework, note revision, and focused exam preparation in the study hall.",
    category: "academic",
  },
  {
    time: "9:00 PM",
    title: "Isha Prayer & Lights Out",
    description:
      "Congregational Isha prayer, personal reflection, sleeping du'a, and restful sleep.",
    category: "spiritual",
  },
];

export const CAMPUS_MOSAIC_ITEMS: CampusMosaicItem[] = [
  {
    id: "sanitation",
    label: "Community",
    title: "Service & Sanitation Day",
    image: "/images/campus/sanitation-day.webp",
    alt: "Students participating in campus environment and sanitation day",
    span: "tall",
  },
  {
    id: "athletics",
    label: "Sports",
    title: "Athletics & Field Events",
    image: "/images/campus/long-jump-girl.webp",
    alt: "Student competing in the long jump event during Sports Fest",
  },
  {
    id: "vocational",
    label: "Vocational",
    title: "Catering & Life Skills",
    image: "/images/campus/cooking-practice.webp",
    alt: "Students learning practical culinary and catering skills",
  },
  {
    id: "independence",
    label: "Heritage",
    title: "Independence Day Celebration",
    image: "/images/campus/independence-day.webp",
    alt: "Students celebrating Nigeria Independence Day in vibrant attire",
    span: "wide",
  },
  {
    id: "culture",
    label: "Culture",
    title: "Cultural Diversity & Arts",
    image: "/images/campus/cultural-day.webp",
    alt: "Students celebrating Nigerian and African heritage on Cultural Day",
  },
];

export const SCHOOL_TRADITIONS: SchoolTradition[] = [
  {
    id: "rer-symposium",
    title: "Reading & Excellence Revelation (RER)",
    tag: "Biennial Symposium",
    description:
      "Our flagship academic and spiritual showcase celebrating eloquence, stage presentations, Quran mastery, and graduation milestones.",
    image: "/images/campus/rer-performance.webp",
    alt: "Students presenting on stage during the Reading and Excellence Revelation symposium",
  },
  {
    id: "excursions",
    title: "Heritage & Discovery Excursions",
    tag: "Field Learning",
    description:
      "Memorable educational journeys including Olumo Rock in Abeokuta and scenic rail adventures on the Lagos–Ibadan train corridor.",
    image: "/images/campus/olumo-rock-trip-4294.webp",
    alt: "Precious Sprouts female students in school uniform during the Olumo Rock excursion",
  },
  {
    id: "mosque-tarbiyah",
    title: "Congregational Prayers & Ramadan Tarbiyah",
    tag: "Spiritual Life",
    description:
      "Daily prayers in the campus mosque, Quran reading groups, Ramadan charity drives, Itikaf reflections, and Dawah Day.",
    image: "/images/campus/mosque-and-kids-praying.webp",
    alt: "Students gathered inside the Precious Sprouts campus mosque for prayers",
  },
  {
    id: "vocational-craft",
    title: "Entrepreneurship & Practical Skills",
    tag: "Real-World Ready",
    description:
      "Dedicated tailoring, fashion design, catering craft, and Talent & Entrepreneurship Week cultivating self-reliant young leaders.",
    image: "/images/campus/tailoring-day.webp",
    alt: "Students developing practical tailoring and garment design skills",
  },
];
