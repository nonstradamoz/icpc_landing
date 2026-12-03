export interface NavItem {
  label: string;
  href: string;
}

export interface HighlightItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: "code" | "users" | "compass" | "globe" | "award";
}

export interface ScheduleEvent {
  id: string;
  dayLabel: string;
  datePlaceholder: string;
  timePlaceholder: string;
  title: string;
  description: string;
  isFeatured?: boolean;
}

export interface SponsorItem {
  id: string;
  name: string;
  tier: string;
  logoSrc: string;
  websiteUrl: string;
  darkSurface?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  imageSrc: string;
  aspect: "landscape" | "portrait" | "square";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_META = {
  eventTitle: "ICPC",
  eventSubtitle: "ASIA WEST AMRITAPURI REGIONALS 2026",
  hostInstitution: "Amrita Vishwa Vidyapeetham",
  campuses: "Amritapuri | Bengaluru | Coimbatore | Mysuru",
  tagline: "Algorithmic mastery meets Indian academic heritage at Amritapuri.",
  datePlaceholder: "December 18 – 20, 2026 (Sample)",
  venuePlaceholder: "Amrita Vishwa Vidyapeetham, Amritapuri",
  registrationUrl: "#register",
  loginUrl: "#login",
  contactEmailPlaceholder: "icpc-amritapuri@amrita.edu",
  contactPhonePlaceholder: "+91 476 280 1280",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Schedule", href: "#schedule" },
  { label: "Venue", href: "#venue" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "Contact", href: "#contact" },
];

export const ABOUT_CONTENT = {
  eyebrow: "Tradition of Excellence",
  heading: "About the Competition",
  lead: "The world’s premier collegiate algorithmic programming contest, uniting top Asia West university teams.",
  paragraphs: [
    "Hosted at Amrita Vishwa Vidyapeetham’s coastal Amritapuri campus, the 2026 Regionals bring together qualified teams to compete for a berth at the ICPC World Finals.",
  ],
  keyFacts: [
    { label: "Format", value: "3 Contestants · 1 Workstation" },
    { label: "Duration", value: "5-Hour Regional Contest" },
    { label: "Scale", value: "150+ Qualified Teams (Sample)" },
    { label: "Host", value: "Amrita Vishwa Vidyapeetham" },
  ],
};

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: "competitive-programming",
    title: "Competitive Programming",
    subtitle: "Algorithmic Rigor",
    description: "Complex problems across graphs, DP, geometry, and combinatorics.",
    iconName: "code",
  },
  {
    id: "university-teams",
    title: "University Teams",
    subtitle: "Team Strategy",
    description: "Three students sharing one machine under strict time pressure.",
    iconName: "users",
  },
  {
    id: "problem-solving",
    title: "Problem Solving",
    subtitle: "Mathematical Depth",
    description: "Curated problem sets testing precision and optimal complexity.",
    iconName: "compass",
  },
  {
    id: "international-competition",
    title: "International Competition",
    subtitle: "World Finals Path",
    description: "Official Asia West regional site under the ICPC Foundation.",
    iconName: "globe",
  },
  {
    id: "technical-excellence",
    title: "Technical Excellence",
    subtitle: "Academic Heritage",
    description: "Supported by Amrita’s faculty and computing infrastructure.",
    iconName: "award",
  },
];

export const SCHEDULE_EVENTS: ScheduleEvent[] = [
  {
    id: "day1-registration",
    dayLabel: "Day 1",
    datePlaceholder: "Dec 18, 2026",
    timePlaceholder: "09:00 AM – 01:00 PM",
    title: "Check-in & Kit Distribution",
    description: "ID verification and regional badge collection at reception.",
  },
  {
    id: "day1-practice",
    dayLabel: "Day 1",
    datePlaceholder: "Dec 18, 2026",
    timePlaceholder: "02:30 PM – 05:00 PM",
    title: "Practice Session",
    description: "Workstation, compiler, and judge queue familiarization.",
  },
  {
    id: "day1-opening",
    dayLabel: "Day 1",
    datePlaceholder: "Dec 18, 2026",
    timePlaceholder: "05:30 PM – 07:30 PM",
    title: "Inaugural Ceremony",
    description: "Official welcome, sponsor keynote, and contest briefing.",
    isFeatured: true,
  },
  {
    id: "day2-contest",
    dayLabel: "Day 2",
    datePlaceholder: "Dec 19, 2026",
    timePlaceholder: "09:00 AM – 02:00 PM",
    title: "ICPC Regional Contest",
    description: "5-hour official competition with final-hour scoreboard freeze.",
    isFeatured: true,
  },
  {
    id: "day3-awards",
    dayLabel: "Day 3",
    datePlaceholder: "Dec 20, 2026",
    timePlaceholder: "09:30 AM – 12:30 PM",
    title: "Scoreboard Reveal & Awards",
    description: "Final standings, medals, and World Finals advancements.",
    isFeatured: true,
  },
];

export const VENUE_CONTENT = {
  eyebrow: "Host Campus",
  heading: "Venue & Location",
  venueName: "Amrita Vishwa Vidyapeetham, Amritapuri",
  institutionDetails:
    "Set along Kerala’s tranquil backwaters, the Amritapuri campus features modern computing labs, auditoriums, and residential facilities.",
  addressLines: [
    "Amriteswari Hall & School of Computing",
    "Clappana P.O., Vallikavu, Kollam",
    "Kerala — 690525, India",
  ],
  travelNotes: [
    {
      mode: "Rail",
      detail: "Kayamkulam Jn (12 km) & Karunagappally (10 km).",
    },
    {
      mode: "Air",
      detail: "Thiruvananthapuram (TRV) & Cochin (COK) airports.",
    },
    {
      mode: "Stay",
      detail: "On-campus hostel & guest lodging for confirmed teams.",
    },
  ],
};

export const SPONSORS: SponsorItem[] = [
  {
    id: "jane-street",
    name: "Jane Street",
    tier: "Global Sponsor",
    logoSrc: "/images/logos/jane-street.png",
    websiteUrl: "https://www.janestreet.com/",
    darkSurface: false,
  },
  {
    id: "jetbrains",
    name: "JetBrains",
    tier: "Global Sponsor",
    logoSrc: "/images/logos/jetbrains.png",
    websiteUrl: "https://www.jetbrains.com/",
    darkSurface: true,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "contest-hall",
    title: "Contest Floor",
    category: "Competition",
    caption: "Teams solving during the 5-hour regional round.",
    imageSrc: "/images/gallery/contest-hall.jpg",
    aspect: "landscape",
  },
  {
    id: "campus-view",
    title: "Amritapuri Campus",
    category: "Campus",
    caption: "Coastal academic campus in Kerala.",
    imageSrc: "/images/gallery/campus-view.jpg",
    aspect: "portrait",
  },
  {
    id: "team-collab",
    title: "Team Strategy",
    category: "Participants",
    caption: "Collaborative whiteboard and code review.",
    imageSrc: "/images/gallery/team-collab.jpg",
    aspect: "landscape",
  },
  {
    id: "award-ceremony",
    title: "Award Ceremony",
    category: "Valedictory",
    caption: "Celebrating top regionalists and volunteers.",
    imageSrc: "/images/gallery/award-ceremony.jpg",
    aspect: "landscape",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-eligibility",
    question: "Who is eligible to participate?",
    answer:
      "Enrolled university students meeting ICPC eligibility rules who qualify via the Asia West Preliminary Round (3 contestants + 1 coach per team).",
  },
  {
    id: "faq-registration",
    question: "How do teams confirm their regional slot?",
    answer:
      "Coaches register on icpc.global and complete site confirmation on the Amritapuri portal after preliminary results.",
  },
  {
    id: "faq-environment",
    question: "Which languages and IDEs are supported?",
    answer:
      "C++20, Java, Python 3, and Kotlin on standardized Linux workstations with VS Code, CLion, and IntelliJ IDEA.",
  },
  {
    id: "faq-materials",
    question: "Are printed reference materials allowed?",
    answer:
      "Yes, up to 25 pages of printed Team Reference Document (TRD) per team. Electronic devices are prohibited.",
  },
];
