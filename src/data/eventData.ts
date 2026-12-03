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
  location?: string;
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
  datePlaceholder: "December 31, 2026 – January 2, 2027",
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
    id: "dec31-opening",
    dayLabel: "Dec 31",
    datePlaceholder: "31-12-2026",
    timePlaceholder: "09:30 - 10:00",
    title: "Opening & Icebreaker Games",
    location: "Workshop Area",
    description: "Welcome session and team icebreaker activities.",
  },
  {
    id: "dec31-activities",
    dayLabel: "Dec 31",
    datePlaceholder: "31-12-2026",
    timePlaceholder: "10:00 - 12:30",
    title: "8 Activities",
    location: "Activity Stations",
    description: "2.5 hours, about 19 minutes each including rotation.",
  },
  {
    id: "dec31-closing-game",
    dayLabel: "Dec 31",
    datePlaceholder: "31-12-2026",
    timePlaceholder: "12:30 - 13:00",
    title: "Closing Game & Debriefing",
    location: "Workshop Area",
    description: "Wrap-up game and session debriefing.",
  },
  {
    id: "dec31-party-booth",
    dayLabel: "Dec 31",
    datePlaceholder: "31-12-2026",
    timePlaceholder: "19:30",
    title: "Party Booth Opens",
    location: "Annapurneswari Hall",
    description: "Evening celebration booth opens.",
  },
  {
    id: "dec31-dinner",
    dayLabel: "Dec 31",
    datePlaceholder: "31-12-2026",
    timePlaceholder: "20:00 - 21:30",
    title: "Dinner",
    location: "Annapurneswari Hall",
    description: "Evening dinner service.",
  },
  {
    id: "dec31-dj-party",
    dayLabel: "Dec 31",
    datePlaceholder: "31-12-2026",
    timePlaceholder: "20:30 - 23:30",
    title: "DJ Party",
    location: "Annapurneswari Hall",
    description: "Music and New Year Eve celebration.",
    isFeatured: true,
  },
  {
    id: "dec31-fireworks-prep",
    dayLabel: "Dec 31",
    datePlaceholder: "31-12-2026",
    timePlaceholder: "23:00 - 23:45",
    title: "Fireworks Preparation",
    location: "Ground",
    description: "Staging and safety setup ahead of midnight.",
  },
  {
    id: "dec31-firecracker",
    dayLabel: "Dec 31",
    datePlaceholder: "31-12-2026",
    timePlaceholder: "23:45 - 00:00",
    title: "Firecracker Display",
    location: "Ground",
    description: "Midnight countdown and firecracker display.",
    isFeatured: true,
  },
  {
    id: "day1-windup",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "00:20",
    title: "Event Wind-up",
    location: "—",
    description: "Conclusion of the New Year Eve program.",
  },
  {
    id: "day1-arrival",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "08:00 - 11:30",
    title: "Team Arrival & Campus Entry",
    location: "Main Campus Entry",
    description: "Official arrival and campus entry for regional teams.",
  },
  {
    id: "day1-helpdesk",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "09:00 - 13:00",
    title: "Help Desk",
    location: "Front lobby",
    description: "Participant assistance and registration support.",
  },
  {
    id: "day1-trds",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "09:00 - 13:00",
    title: "TRDS Counter",
    location: "Stairway opposite to Kripa Hall",
    description: "Team Reference Document submission and verification.",
  },
  {
    id: "day1-lounge",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "—",
    title: "Lounge Area",
    location: "Front Area near lift",
    description: "Designated waiting and team lounge area.",
  },
  {
    id: "day1-goodies",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "09:00 - 13:00",
    title: "Goodie Distribution",
    location: "Amriteshwari Hall",
    description: "Distribution of participant kits and official regional merchandise.",
  },
  {
    id: "day1-photobooth",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "09:30 - 13:30",
    title: "Photo Booth & Media Coverage",
    location: "Registration Lobby",
    description: "Official team portraits and media coverage.",
  },
  {
    id: "day1-lunch",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "14:00 - 15:00",
    title: "Lunch Break",
    location: "Designated Dining Area",
    description: "Afternoon lunch break for contestants and coaches.",
  },
  {
    id: "day1-opening",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "15:30 - 17:00",
    title: "Opening Ceremony",
    location: "Acharya Hall",
    description: "Official inaugural ceremony and regional address.",
    isFeatured: true,
  },
  {
    id: "day1-practice",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "17:00 - 18:00",
    title: "Practice Contest / System Familiarisation",
    location: "Contest Labs",
    description: "Workstation, compiler, and judge system familiarisation.",
    isFeatured: true,
  },
  {
    id: "day1-refreshments",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "18:00 - 19:00",
    title: "Free Time & Refreshments",
    location: "Campus",
    description: "Evening break and refreshments across campus.",
  },
  {
    id: "day1-banquet",
    dayLabel: "Day 1",
    datePlaceholder: "01-01-2027",
    timePlaceholder: "19:00 - 21:00",
    title: "Banquet Dinner & Cultural Interaction",
    location: "Banquet Hall",
    description: "Official banquet dinner and cultural exchange.",
    isFeatured: true,
  },
  {
    id: "day2-breakfast",
    dayLabel: "Day 2",
    datePlaceholder: "02-01-2027",
    timePlaceholder: "08:00 - 08:30",
    title: "Breakfast",
    location: "Dining Area",
    description: "Morning breakfast prior to contest reporting.",
  },
  {
    id: "day2-reporting",
    dayLabel: "Day 2",
    datePlaceholder: "02-01-2027",
    timePlaceholder: "08:30 - 09:15",
    title: "Participant Reporting & Seating",
    location: "Contest Labs",
    description: "Team reporting and workstation seating.",
  },
  {
    id: "day2-instructions",
    dayLabel: "Day 2",
    datePlaceholder: "02-01-2027",
    timePlaceholder: "09:15 - 09:30",
    title: "Final Contest Instructions",
    location: "Contest Labs",
    description: "Pre-contest briefing and rules confirmation.",
  },
  {
    id: "day2-contest",
    dayLabel: "Day 2",
    datePlaceholder: "02-01-2027",
    timePlaceholder: "09:30 - 14:30",
    title: "Main ICPC Contest (5 Hours)",
    location: "Contest Labs",
    description: "Five-hour official ICPC Asia West Amritapuri Regional Contest.",
    isFeatured: true,
  },
  {
    id: "day2-lunch",
    dayLabel: "Day 2",
    datePlaceholder: "02-01-2027",
    timePlaceholder: "14:30 - 15:30",
    title: "Lunch Break",
    location: "Dining Area",
    description: "Post-contest lunch break.",
  },
  {
    id: "day2-assembly",
    dayLabel: "Day 2",
    datePlaceholder: "02-01-2027",
    timePlaceholder: "15:30 - 16:00",
    title: "Auditorium Preparation & Participant Assembly",
    location: "Main Auditorium",
    description: "Assembly of teams, coaches, and guests for the closing session.",
  },
  {
    id: "day2-closing",
    dayLabel: "Day 2",
    datePlaceholder: "02-01-2027",
    timePlaceholder: "16:00 - 17:30",
    title: "Closing Ceremony & Awards",
    location: "Main Auditorium",
    description: "Final standings reveal, medal presentation, and awards.",
    isFeatured: true,
  },
  {
    id: "day2-media",
    dayLabel: "Day 2",
    datePlaceholder: "02-01-2027",
    timePlaceholder: "17:30 - 18:00",
    title: "Media Interaction & Photography",
    location: "Stage / Lobby",
    description: "Winner portraits and post-ceremony media interaction.",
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
