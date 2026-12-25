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
  id: "abubakr" | "umar" | "uthman" | "ali";
  name: string;
  colorName: "Red" | "Blue" | "Yellow" | "Green";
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
    name: "Eco & Environmental Club",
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
    id: "abubakr",
    name: "Abu Bakr House",
    colorName: "Red",
    motto: "Truthfulness, Courage & Resilience",
    colorHex: "#0B4EA2",
    bgClass: "bg-primary",
    description:
      "Inspired by noble truthfulness and courage — bringing unstoppable energy, spirited marches, and determined track performances.",
    image: "/images/campus/red-house.webp",
    alt: "Abu Bakr House (Red) students showing team pride at Precious Sprouts Sports Fest",
  },
  {
    id: "umar",
    name: "Umar House",
    colorName: "Blue",
    motto: "Justice, Discipline & Determination",
    colorHex: "#0284C7",
    bgClass: "bg-sky-deep",
    description:
      "Known for disciplined teamwork, sharp march-past formation, tactical relays, and dignified sportsmanship across every arena.",
    image: "/images/campus/blue-house.webp",
    alt: "Umar House (Blue) students marching in unity during Inter-House Sports Fest",
  },
  {
    id: "uthman",
    name: "Uthman House",
    colorName: "Yellow",
    motto: "Generosity, Radiance & Unity",
    colorHex: "#D4A12A",
    bgClass: "bg-gold",
    description:
      "Radiating warmth, camaraderie, and golden determination in track sprints, field contests, and enthusiastic inter-house cheers.",
    image: "/images/campus/yellow-house.webp",
    alt: "Uthman House (Yellow) students cheering and competing at Precious Sprouts Sports Fest",
  },
  {
    id: "ali",
    name: "Ali House",
    colorName: "Green",
    motto: "Wisdom, Strength & Perseverance",
    colorHex: "#072A5E",
    bgClass: "bg-primary-deep",
    description:
      "Grounded in wisdom, athletic poise, and steady perseverance — excelling in team relays, martial arts discipline, and brotherhood.",
    image: "/images/campus/taekwondo-group.webp",
    alt: "Students representing Ali House (Green) spirit and athletic discipline on the campus courtyard",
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
    id: "taekwondo-action",
    label: "Sports",
    title: "Taekwondo & Martial Arts Action",
    image: "/images/campus/taekwondo-action.webp",
    alt: "Students performing a dynamic Taekwondo martial arts showcase at Sports Fest",
    span: "tall",
  },
  {
    id: "lower-primary",
    label: "Academics",
    title: "Bright Classroom Learning",
    image: "/images/campus/lower-primary.webp",
    alt: "Precious Sprouts lower primary learners engaged in a bright sky-blue classroom",
  },
  {
    id: "rail-excursion",
    label: "Excursion",
    title: "Lagos Rail / Blue Line Excursion",
    image: "/images/campus/train-trip-20240524.webp",
    alt: "Primary boys in blue checkered uniforms enjoying views inside the Lagos Blue Line metro train",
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
    id: "rer-celebration",
    title: "Annual Recognize, Encourage, Reward (RER)",
    tag: "Annual Celebration",
    description:
      "Our flagship annual RER celebration honours student effort and excellence through stage presentations, Quran mastery, awards, and graduation milestones.",
    image: "/images/campus/rer-performance.webp",
    alt: "Students presenting on stage during the Annual Recognize, Encourage, Reward (RER) celebration",
  },
  {
    id: "excursions",
    title: "Heritage & Discovery Excursions",
    tag: "Field Learning",
    description:
      "Memorable educational journeys including Olumo Rock in Abeokuta and the Lagos Rail / Blue Line excursion exploring modern urban transit and geography.",
    image: "/images/campus/olumo-rock-trip-4285.webp",
    alt: "Precious Sprouts Primary and Secondary students in school uniform during the Olumo Rock excursion",
  },
  {
    id: "mosque-tarbiyah",
    title: "Congregational Prayers & Ramadan Tarbiyah",
    tag: "Spiritual Life",
    description:
      "Daily prayers in the campus mosque, Quran reading groups, Ramadan charity drives, I'tikaf reflections, and Da'wah Day.",
    image: "/images/campus/mosque-and-kids-praying.webp",
    alt: "Students gathered inside the Precious Sprouts campus mosque for prayers",
  },
  {
    id: "sports-taekwondo",
    title: "4-House Sports Fest & Taekwondo Excellence",
    tag: "Athletic Spirit",
    description:
      "Spirited competitions among Abu Bakr, Umar, Uthman, and Ali Houses alongside relay races, march-past parades, and disciplined Taekwondo displays.",
    image: "/images/campus/taekwondo-group.webp",
    alt: "Precious Sprouts Taekwondo Club members lined up in crisp white uniforms on the school courtyard",
  },
];
