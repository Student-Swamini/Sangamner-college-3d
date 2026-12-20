/**
 * Sangamner College 3D — Centralized Institutional & Demo Data
 * ----------------------------------------------------------------------------
 * Official College:
 *   Sangamner Nagarpalika Arts, D. J. Malpani Commerce & B. N. Sarda Science
 *   College (Autonomous), Sangamner — commonly known as Sangamner College.
 *
 * DATA TRANSPARENCY NOTICE:
 * - Fields marked `verified: true` are sourced from the official college
 *   website (https://www.sangamnercollege.edu.in) and verified public records.
 * - The 3D campus layout, coordinates, building shapes, sample events, and
 *   placeholder timings are ILLUSTRATIVE / SAMPLE representations designed
 *   for interactive virtual campus exploration. They are NOT an architectural
 *   survey or live college database.
 *
 * Update this single file to customize content across all 9 pages.
 */

export const SITE_INFO = {
  brandName: "Sangamner College",
  brandSuffix: "3D",
  officialName:
    "Sangamner Nagarpalika Arts, D. J. Malpani Commerce & B. N. Sarda Science College",
  commonName: "Sangamner College",
  shortAcronym: "SN Arts, DJM Commerce & BNS Science College",
  projectTitle: "Interactive 3D Virtual Campus & College Information Explorer",
  tagline: "Explore Sangamner College in a New Dimension",
  parentBody: "Shikshan Prasarak Sanstha, Sangamner",
  affiliation: "Savitribai Phule Pune University (SPPU)",
  autonomyStatus: "Autonomous (conferred by UGC, New Delhi — 2020)",
  naacGrade: "NAAC Re-Accredited 'A+' Grade (CGPA 3.58, 3rd Cycle)",
  established: "January 23, 1961",
  campusArea: "50 Acres (Eco-Friendly Green Campus)",
  motto: "Spread Knowledge unto the Last",
  principalName: "Prof. Dr. Arun Hari Gaikwad",
  principalQualification: "M.Com., M.Phil., Ph.D., D.C.F.A.",
  address:
    "Ghulewadi, Pune–Nashik Highway (NH–50), Sangamner, Dist. Ahmednagar, Maharashtra 422605, India",
  officePhone: "(02425) 223181 / (02425) 222869",
  admissionPhone: "7620111689 (Verify on official site)",
  examPhone: "+91 8888147195 (Verify on official site)",
  officialEmail: "ahgaikwad@sangamnercollege.edu.in",
  officialWebsite: "https://www.sangamnercollege.edu.in",
  repositoryPlaceholder: "https://github.com/<your-username>/Sangamner-College-3D",
  liveUrlPlaceholder: "[Add live public URL after deployment]",
  disclaimer:
    "Institutional facts and authentic campus photographs are sourced from sangamnercollege.edu.in. The 3D campus layout is a conceptual photo-based visualization (not a surveyed digital twin), and events/notices shown are clearly labelled sample entries.",
  navItems: [
    { label: "Home", href: "index.html", id: "home" },
    { label: "3D Explorer", href: "explorer.html", id: "explorer" },
    { label: "About", href: "about.html", id: "about" },
    { label: "Departments", href: "departments.html", id: "departments" },
    { label: "Facilities", href: "facilities.html", id: "facilities" },
    { label: "Campus Life", href: "campus-life.html", id: "campus-life" },
    { label: "Events", href: "events.html", id: "events" },
    { label: "Gallery", href: "gallery.html", id: "gallery" },
    { label: "Visitor Guide", href: "visitor-guide.html", id: "visitor-guide" }
  ]
};

export const COLLEGE_STATS = [
  { icon: "🏛️", value: "1961", label: "Established (Jan 23)" },
  { icon: "🏅", value: "A+ (3.58)", label: "NAAC Grade (3rd Cycle)" },
  { icon: "🌿", value: "50 Acres", label: "Lush Green Campus" },
  { icon: "📚", value: "1,22,000+", label: "Library Books & Resources" }
];

export const ABOUT_INFO = {
  intro:
    "Sangamner Nagarpalika Arts, D. J. Malpani Commerce & B. N. Sarda Science College — widely known as Sangamner College — was established on January 23, 1961 by Shikshan Prasarak Sanstha, Sangamner. Located along the Pune–Nashik Highway (NH–50) at Ghulewadi, the autonomous institution serves rural and urban learners with accessible, skill-oriented higher education across Humanities, Commerce & Management, Science & Technology, and Vocational studies.",
  vision: "Spread Knowledge unto the last.",
  mission:
    "To make local excellence globally competitive by employing innovative and skill-based educational programs for students from diverse cultural backgrounds, and to boost their self-confidence through spiritual, moral, intellectual, social, emotional, and physical development.",
  historyTimeline: [
    {
      year: "1961",
      title: "Foundation of Sangamner College",
      text: "Founded on January 23, 1961 (birth anniversary of Netaji Subhash Chandra Bose) by Shikshan Prasarak Sanstha, Sangamner with Arts and Commerce streams and the Central Library."
    },
    {
      year: "1965",
      title: "Introduction of Science Stream",
      text: "Expanded to include B. N. Sarda Science faculty, strengthening core laboratory and scientific education in the region."
    },
    {
      year: "2002 – 2020",
      title: "Repeated SPPU Best College Honors",
      text: "Recognized multiple times with the Best College Award by Savitribai Phule Pune University (2002, 2008, 2011–12, 2012–13, and 2019–20), plus IQAC established in September 2004."
    },
    {
      year: "2020",
      title: "Autonomous Status & Quality Milestones",
      text: "Conferred Autonomous status by the University Grants Commission (UGC), New Delhi, enabling curriculum innovation alongside NAAC A+ (CGPA 3.58) re-accreditation."
    }
  ],
  recognitions: [
    "Affiliated to Savitribai Phule Pune University (SPPU), Pune",
    "Autonomous status conferred by UGC, New Delhi (2020)",
    "NAAC Re-Accredited with 'A+' Grade (CGPA 3.58, 3rd Cycle)",
    "Multiple-time SPPU Best College Award recipient (2002, 2008, 2011–12, 2012–13, 2019–20)",
    "Recognized for DBT Star College Scheme & DST-FIST supported science initiatives",
    "Internal Quality Assurance Cell (IQAC) active since September 13, 2004",
    "Recognized Best NCC Unit & Best NSS Unit honors and SPPU Sports awards"
  ]
};

export const BUILDING_CATEGORIES = [
  { id: "all", label: "All Locations" },
  { id: "academic", label: "Academic" },
  { id: "labs", label: "Science & Labs" },
  { id: "campus-life", label: "Campus Life" },
  { id: "sports-green", label: "Sports & Green" },
  { id: "admin", label: "Admin & Hostels" }
];

/**
 * Conceptual 3D Campus Buildings & Zones
 * Coordinates are in Three.js world units (stylized campus ground: 112 x 86).
 * Note: This layout is an ILLUSTRATIVE conceptual representation of Sangamner
 * College's verified facilities — NOT a surveyed architectural map.
 */
export const BUILDINGS = [
  {
    id: "main-academic",
    name: "Main College Building",
    shortLabel: "Main Block",
    category: "academic",
    categoryLabel: "Academic",
    verified: true,
    description:
      "Conceptual centerpiece representing the core academic building of Sangamner College, anchoring Arts, Commerce & Science lecture halls and academic coordination.",
    facilities: [
      "Undergraduate & Postgraduate Classrooms",
      "Seminar & Presentation Spaces",
      "Central Academic Notice Display",
      "Wi-Fi Enabled Learning Zone"
    ],
    departmentInfo: "Represents the core academic spine serving Humanities, Commerce & Science students.",
    locationOnCampus: "Conceptual Zone: Central North Plaza (Facing Main Boulevard)",
    floors: "Conceptual Multi-Storey Block",
    timings: "Verify official timings at sangamnercollege.edu.in",
    image: "assets/images/real/main-academic-courtyard.jpg",
    detailPage: "departments.html",
    accent: "#38bdf8",
    position: { x: 0, z: -13 },
    size: { w: 22, h: 10.5, d: 9.2 },
    camOffset: { x: 0, y: 18, z: 25 },
    style: "main"
  },
  {
    id: "library",
    name: "Central Library (Knowledge Resource Center)",
    shortLabel: "Central Library",
    category: "academic",
    categoryLabel: "Academic",
    verified: true,
    description:
      "Established alongside the college in 1961, the Knowledge Resource Center houses over 1,22,000 books, periodicals, multimedia resources, and digital access through INFLIBNET (N-LIST) and DELNET.",
    facilities: [
      "1,22,000+ Books & Reference Collection",
      "INFLIBNET (N-LIST) & DELNET E-Resources",
      "Linkage with Jaykar Library (SPPU)",
      "Reading Hall & Inter-Library Loan"
    ],
    departmentInfo: "Serves all Arts, Commerce, Science, Vocational, and Ph.D. research scholars.",
    locationOnCampus: "Conceptual Zone: West Courtyard",
    floors: "Illustrative Rotunda Representation",
    timings: "Verify official library hours on college portal",
    image: "assets/images/real/central-library.jpg",
    detailPage: "facilities.html#library",
    accent: "#0ea5e9",
    position: { x: -21, z: -11 },
    size: { w: 12.2, h: 7.6, d: 12.2 },
    camOffset: { x: -16, y: 14, z: 18 },
    style: "rotunda"
  },
  {
    id: "arts-commerce-wing",
    name: "Arts & Commerce Academic Wing",
    shortLabel: "Arts & Commerce",
    category: "academic",
    categoryLabel: "Academic",
    verified: true,
    description:
      "Represents Sangamner Nagarpalika Arts & D. J. Malpani Commerce faculties, offering Humanities (English, Marathi, Hindi, Sanskrit, History, Economics, Political Science, Geography, Philosophy, Psychology), Commerce, BBA, and BCA programs.",
    facilities: [
      "Faculty Lecture Theatres",
      "Commerce & Management Classrooms",
      "Language & Humanities Study Rooms",
      "Research Guidance Spaces"
    ],
    departmentInfo: "Home to Humanities, Commerce & Management departments (B.A., M.A., B.Com., M.Com., BBA, BCA).",
    locationOnCampus: "Conceptual Zone: West Academic Wing",
    floors: "Illustrative 3-Storey Representation",
    timings: "Verify official schedule on college portal",
    image: "assets/images/real/commerce-bhavan.jpg",
    detailPage: "departments.html#commerce",
    accent: "#f59e0b",
    position: { x: -26, z: 9 },
    size: { w: 14.5, h: 7.6, d: 9 },
    camOffset: { x: -15, y: 14, z: 20 },
    style: "modern"
  },
  {
    id: "science-block",
    name: "B. N. Sarda Science Wing",
    shortLabel: "Science Wing",
    category: "academic",
    categoryLabel: "Academic",
    verified: true,
    description:
      "Represents the B. N. Sarda Science faculty (introduced in 1965), spanning Physics, Chemistry, Mathematics & Statistics, Botany, Zoology, Computer Science, and Electronics.",
    facilities: [
      "Core Science Department Rooms",
      "Research & Postgraduate Labs",
      "DBT Star College & DST-FIST Supported Wing",
      "Botanical Specimen & Study Area"
    ],
    departmentInfo: "B.Sc., M.Sc., and Ph.D. research disciplines under Science & Technology.",
    locationOnCampus: "Conceptual Zone: East Academic Wing",
    floors: "Illustrative 3-Storey Representation",
    timings: "Verify official department hours",
    image: "assets/images/real/science-building.jpg",
    detailPage: "departments.html#chemistry",
    accent: "#10b981",
    position: { x: 23, z: -12 },
    size: { w: 15.5, h: 8.2, d: 9.2 },
    camOffset: { x: 16, y: 15, z: 20 },
    style: "modern"
  },
  {
    id: "computer-lab",
    name: "Computer Science & IT Laboratories",
    shortLabel: "Computer Labs",
    category: "labs",
    categoryLabel: "Science & Labs",
    verified: true,
    description:
      "Dedicated computing laboratories supporting Computer Science, BCA, B.Voc (Software Development), and digital skill-building practicals.",
    facilities: [
      "Computer Workstation Clusters",
      "Campus Wi-Fi & Network Access",
      "Project & Practical Session Zones",
      "Display & Demonstration Systems"
    ],
    departmentInfo: "Supports Computer Science, BCA & Vocational software programs.",
    locationOnCampus: "Conceptual Zone: Inner West Quad",
    floors: "Illustrative 2-Storey Lab Block",
    timings: "Verify official lab timetable",
    image: "assets/images/real/computer-lab.jpg",
    detailPage: "facilities.html#computer-labs",
    accent: "#38bdf8",
    position: { x: -12, z: 9 },
    size: { w: 10.5, h: 5.5, d: 8 },
    camOffset: { x: -12, y: 12, z: 17 },
    style: "lab"
  },
  {
    id: "science-lab",
    name: "Physics, Chemistry & Life Science Labs",
    shortLabel: "Science Labs",
    category: "labs",
    categoryLabel: "Science & Labs",
    verified: true,
    description:
      "Hands-on practical laboratories supporting Physics, Chemistry, Botany, Zoology, and Electronics experiments for undergraduate and postgraduate learners.",
    facilities: [
      "Structured Experiment Benches",
      "Instrumentation & Research Setups",
      "Botanical & Biological Study Resources",
      "Lab Safety & First-Aid Provisions"
    ],
    departmentInfo: "Shared practical infrastructure for B. N. Sarda Science departments.",
    locationOnCampus: "Conceptual Zone: East Inner Quad",
    floors: "Illustrative 2-Storey Lab Block",
    timings: "Scheduled practical batches (Verify officially)",
    image: "assets/images/real/chemistry-lab.jpg",
    detailPage: "facilities.html#laboratories",
    accent: "#10b981",
    position: { x: 14, z: -2 },
    size: { w: 10.5, h: 5.6, d: 7.6 },
    camOffset: { x: 12, y: 12, z: 17 },
    style: "lab"
  },
  {
    id: "auditorium",
    name: "Auditorium & Seminar Complex",
    shortLabel: "Auditorium",
    category: "campus-life",
    categoryLabel: "Campus Life",
    verified: true,
    description:
      "Well-equipped auditorium and seminar halls hosting conferences, guest lectures, workshops, cultural programs, and annual college celebrations.",
    facilities: [
      "Event & Conference Seating",
      "Stage Lighting & Audio-Visual Setup",
      "Acoustic Presentation Environment",
      "Seminar & Workshop Ready Layout"
    ],
    departmentInfo: "Coordinated across academic departments, IQAC, and cultural committees.",
    locationOnCampus: "Conceptual Zone: East Central Plaza",
    floors: "Illustrative Double-Height Hall",
    timings: "Event-based schedule",
    image: "assets/images/real/campus-assembly.jpg",
    detailPage: "facilities.html#auditorium",
    accent: "#f59e0b",
    position: { x: 18, z: 12 },
    size: { w: 13.5, h: 7.6, d: 11 },
    camOffset: { x: 14, y: 14, z: 19 },
    style: "auditorium"
  },
  {
    id: "canteen",
    name: "Arched Courtyard & Student Common Zone",
    shortLabel: "Courtyard",
    category: "campus-life",
    categoryLabel: "Campus Life",
    verified: false,
    description:
      "Authentic view of the arched academic courtyard and student common walkway. (Dedicated canteen photograph pending official upload.)",
    facilities: [
      "Indoor Refreshment Space (Illustrative)",
      "Outdoor Courtyard Seating (Illustrative)",
      "Drinking Water Area",
      "Peer Discussion Zone"
    ],
    departmentInfo: "Common student amenity zone — verify exact location and menu on campus.",
    locationOnCampus: "Conceptual Zone: South-West Courtyard",
    floors: "Illustrative Pavilion",
    timings: "Verify official canteen hours",
    image: "assets/images/real/arts-arched-wing.jpg",
    detailPage: "facilities.html#common-areas",
    accent: "#f59e0b",
    position: { x: -12, z: 23 },
    size: { w: 11, h: 4.5, d: 8 },
    camOffset: { x: -10, y: 11, z: 18 },
    style: "canteen"
  },
  {
    id: "admin-block",
    name: "Administrative Block & IQAC Office",
    shortLabel: "Admin & IQAC",
    category: "admin",
    categoryLabel: "Admin & Hostels",
    verified: true,
    description:
      "Represents the administrative office, Principal's office, examination section, and Internal Quality Assurance Cell (IQAC, established September 13, 2004).",
    facilities: [
      "General Office & Admission Helpdesk",
      "IQAC Quality Coordination",
      "Examination Section",
      "Health / First-Aid Support Info"
    ],
    departmentInfo: "Informational overview only — no online login or student portal is simulated here.",
    locationOnCampus: "Conceptual Zone: South-East Entrance Corridor",
    floors: "Illustrative 2-Storey Block",
    timings: "Verify official office hours",
    image: "assets/images/real/library-office.jpg",
    detailPage: "visitor-guide.html",
    accent: "#f59e0b",
    position: { x: 11, z: 24 },
    size: { w: 11.5, h: 6.2, d: 7 },
    camOffset: { x: 12, y: 12, z: 18 },
    style: "modern"
  },
  {
    id: "sports-ground",
    name: "Gymkhana & 400m Sports Ground",
    shortLabel: "Sports Ground",
    category: "sports-green",
    categoryLabel: "Sports & Green",
    verified: true,
    description:
      "Sangamner College boasts an acclaimed Gymkhana with a 400-meter 8-lane running track, grounds for cricket, football, hockey, kabaddi, kho-kho, basketball, volleyball, archery, plus indoor wrestling, fencing, badminton, chess, mallakhamb, and a multi-gym.",
    facilities: [
      "400m 8-Lane Running Track",
      "Cricket, Football, Hockey, Kabaddi & Kho-Kho",
      "Basketball, Volleyball, Handball & Archery",
      "Equipped Multi-Gym & Indoor Sports"
    ],
    departmentInfo: "Recognized with SPPU Best College in Sports honors.",
    locationOnCampus: "Conceptual Zone: East Campus Athletic Field",
    floors: "Outdoor Complex & Gymkhana",
    timings: "Verify official ground hours",
    image: "assets/images/real/sports-ground-panorama.jpg",
    detailPage: "facilities.html#gymkhana",
    accent: "#10b981",
    position: { x: 37, z: 8 },
    size: { w: 20, h: 1.5, d: 28 },
    camOffset: { x: 24, y: 21, z: 27 },
    style: "sports"
  },
  {
    id: "campus-garden",
    name: "Central Botanical Garden & Green Plaza",
    shortLabel: "Green Garden",
    category: "sports-green",
    categoryLabel: "Sports & Green",
    verified: true,
    description:
      "Celebrates the 50-acre lush green, eco-friendly campus environment and botanical study spaces linking academic blocks with shaded seating and reflective pathways.",
    facilities: [
      "Botanical & Shade Greenery",
      "Landscaped Walkways",
      "Central Reflective Plaza",
      "Quiet Outdoor Study Benches"
    ],
    departmentInfo: "Supports eco-friendly campus life and Botany observational learning.",
    locationOnCampus: "Conceptual Zone: Center of Campus",
    floors: "Outdoor Landscaped Plaza",
    timings: "Open during campus hours",
    image: "assets/images/real/central-garden.jpg",
    detailPage: "facilities.html#green-campus",
    accent: "#34d399",
    position: { x: 0, z: 4 },
    size: { w: 12.2, h: 1.2, d: 12.2 },
    camOffset: { x: 10, y: 12, z: 18 },
    style: "garden"
  },
  {
    id: "hostels",
    name: "Boys' & Girls' Hostels (Conceptual)",
    shortLabel: "Hostels",
    category: "admin",
    categoryLabel: "Admin & Hostels",
    verified: true,
    description:
      "Sangamner College provides separate, secure on-campus hostel accommodations for boys and girls. Shown here as a single illustrative residential block.",
    facilities: [
      "Separate Boys' & Girls' Hostels",
      "Secure On-Campus Residential Zone",
      "Student Support & Study Environment",
      "Nearby Campus Pathways"
    ],
    departmentInfo: "Contact the college office for official hostel admission details and fees.",
    locationOnCampus: "Conceptual Zone: North-West Residential Edge",
    floors: "Illustrative Residential Block",
    timings: "Verify official hostel rules & timings",
    image: "assets/images/real/hostel-courtyard.jpg",
    detailPage: "facilities.html#hostels",
    accent: "#38bdf8",
    position: { x: -34, z: -18 },
    size: { w: 11.5, h: 8.6, d: 8.2 },
    camOffset: { x: -16, y: 14, z: 19 },
    style: "hostel"
  },
  {
    id: "entrance-gate",
    name: "NH–50 Main Entrance Gate",
    shortLabel: "Main Gate",
    category: "admin",
    categoryLabel: "Admin & Hostels",
    verified: true,
    description:
      "Conceptual main gateway along the Pune–Nashik Highway (NH–50) at Ghulewadi, serving as the starting point for the guided Sangamner College 3D campus tour.",
    facilities: [
      "NH–50 Highway Approach",
      "Pedestrian & Vehicle Access",
      "Visitor Guidance Point",
      "Campus Directory Concept"
    ],
    departmentInfo: "Start here to explore the interactive virtual campus.",
    locationOnCampus: "South Campus Perimeter — Ghulewadi, NH–50",
    floors: "Conceptual Gateway Structure",
    timings: "Verify official entry hours",
    image: "assets/images/real/main-entrance-gate.jpg",
    detailPage: "visitor-guide.html",
    accent: "#f59e0b",
    position: { x: 0, z: 35 },
    size: { w: 14.5, h: 6.4, d: 4 },
    camOffset: { x: 9, y: 11, z: 18 },
    style: "gate"
  },
  {
    id: "parking",
    name: "Green Campus Avenue (Conceptual Parking Zone)",
    shortLabel: "Green Avenue",
    category: "admin",
    categoryLabel: "Admin & Hostels",
    verified: false,
    description:
      "Illustrative student and visitor parking bay placed near the entrance corridor for virtual campus orientation.",
    facilities: [
      "Two-Wheeler & Four-Wheeler Bays (Illustrative)",
      "Visitor Zone Near Main Gate",
      "Shaded Canopy Concept",
      "Easy Walkway Access"
    ],
    departmentInfo: "Verify designated on-campus parking zones during your visit.",
    locationOnCampus: "Conceptual Zone: South-West Entry Perimeter",
    floors: "Open Covered Plaza (Illustrative)",
    timings: "Open during campus hours",
    image: "assets/images/real/green-avenue.jpg",
    detailPage: "visitor-guide.html",
    accent: "#38bdf8",
    position: { x: -30, z: 27 },
    size: { w: 14, h: 3.8, d: 10 },
    camOffset: { x: -16, y: 12, z: 18 },
    style: "parking"
  }
];

export const FACILITIES = [
  {
    id: "library",
    name: "Central Library (Knowledge Resource Center)",
    category: "Academic Resource",
    buildingId: "library",
    image: "assets/images/real/central-library.jpg",
    verified: true,
    short: "Established in 1961 with over 1,22,000 books, periodicals, digital journals, INFLIBNET (N-LIST), DELNET, and Jaykar Library connectivity.",
    highlights: ["1,22,000+ Books & Texts", "INFLIBNET (N-LIST) & DELNET", "SPPU Jaykar Library Link", "Inter-Library Loan"],
    timings: "Verify official hours on college website",
    note: "Verified from sangamnercollege.edu.in"
  },
  {
    id: "gymkhana",
    name: "Gymkhana & Sports Complex",
    category: "Sports & Athletics",
    buildingId: "sports-ground",
    image: "assets/images/real/gymnasium.jpg",
    verified: true,
    short: "400m 8-lane track, multi-sport outdoor grounds, indoor arenas, and 12- & 16-station multi-gym setups.",
    highlights: ["400m 8-Lane Running Track", "Cricket, Football, Hockey & Kabaddi", "Wrestling, Fencing & Mallakhamb", "Multi-Gym & Fitness Equipment"],
    timings: "Verify official ground timings",
    note: "Verified from sangamnercollege.edu.in"
  },
  {
    id: "laboratories",
    name: "Science Laboratories",
    category: "Practical Learning",
    buildingId: "science-lab",
    image: "assets/images/real/chemistry-lab.jpg",
    verified: true,
    short: "Modern laboratories supporting Physics, Chemistry, Botany, Zoology, Electronics, and postgraduate research.",
    highlights: ["DBT Star College Supported", "DST-FIST Infrastructure", "UG, PG & Research Labs", "Botanical Specimen Resources"],
    timings: "Scheduled practical slots",
    note: "Verified from sangamnercollege.edu.in"
  },
  {
    id: "computer-labs",
    name: "Computer Science & IT Facilities",
    category: "Technology",
    buildingId: "computer-lab",
    image: "assets/images/real/computer-lab.jpg",
    verified: true,
    short: "Computer-equipped laboratories and Wi-Fi campus access powering Computer Science, BCA, and vocational IT learning.",
    highlights: ["Equipped Computing Labs", "Wi-Fi Enabled Campus", "B.Voc Software Dev Support", "Digital Resource Access"],
    timings: "Verify official lab timings",
    note: "Verified from sangamnercollege.edu.in"
  },
  {
    id: "auditorium",
    name: "Auditorium & Seminar Complexes",
    category: "Events & Culture",
    buildingId: "auditorium",
    image: "assets/images/real/computer-lab.jpg",
    verified: true,
    short: "Dedicated halls designed for conferences, guest lectures, cultural programs, workshops, and academic celebrations.",
    highlights: ["Seminar & Conference Halls", "Audio-Visual Presentation Setup", "Cultural Event Venue", "Guest Lecture Hosting"],
    timings: "Open during scheduled events",
    note: "Verified from public institutional profiles"
  },
  {
    id: "hostels",
    name: "Boys' & Girls' Hostels",
    category: "Student Support",
    buildingId: "hostels",
    image: "assets/images/real/campus-assembly.jpg",
    verified: true,
    short: "Separate on-campus residential hostels available for both male and female students.",
    highlights: ["Separate Girls' Hostel", "Separate Boys' Hostel", "On-Campus Location", "Secure Environment"],
    timings: "Contact office for admission rules",
    note: "Verified from sangamnercollege.edu.in"
  },
  {
    id: "green-campus",
    name: "50-Acre Eco-Friendly Campus & Gardens",
    category: "Green Campus",
    buildingId: "campus-garden",
    image: "assets/images/real/botanical-garden.jpg",
    verified: true,
    short: "Expansive green campus in Ghulewadi offering open spaces, pathways, botanical flora, and a peaceful academic setting.",
    highlights: ["50-Acre Green Campus", "Botanical Study Flora", "Connected Walkways", "Eco-Friendly Setting"],
    timings: "Open during campus hours",
    note: "Verified from sangamnercollege.edu.in"
  },
  {
    id: "health-center",
    name: "Health / First-Aid Center",
    category: "Health & Wellness",
    buildingId: "admin-block",
    image: "assets/images/real/library-office.jpg",
    verified: true,
    short: "On-campus health and first-aid support corner for student wellbeing during academic and sports hours.",
    highlights: ["First-Aid Assistance", "Near Sports & Admin Zones", "Emergency Care Guidance", "Student Wellness Support"],
    timings: "Verify staffing & hours officially",
    note: "Verify exact details on college website"
  },
  {
    id: "common-areas",
    name: "Student Courtyards & Common Areas (Canteen Photo Pending)",
    category: "Student Life",
    buildingId: "canteen",
    image: "assets/images/real/arts-arched-wing.jpg",
    verified: false,
    short: "Illustrative representation of designated common areas and refreshment spaces for students between lectures.",
    highlights: ["Common Seating Areas", "Refreshment Concept", "Accessible Campus Pathways", "Verify Hours On-Site"],
    timings: "Placeholder — verify on campus",
    note: "Illustrative sample card"
  },
  {
    id: "seminar-hall",
    name: "IQAC & Seminar Spaces",
    category: "Quality & Academics",
    buildingId: "main-academic",
    image: "assets/images/real/garden-commerce-view.jpg",
    verified: true,
    short: "IQAC (established 2004) coordinates quality enhancement, academic workshops, and institutional best practices.",
    highlights: ["Active Since Sept 2004", "Quality Benchmarking", "Workshops & Faculty Talks", "NAAC Coordination"],
    timings: "Office hours (Verify officially)",
    note: "Verified from sangamnercollege.edu.in"
  }
];

export const DEPARTMENTS = [
  {
    id: "humanities",
    code: "ARTS",
    faculty: "Humanities",
    name: "Arts & Humanities Departments",
    buildingId: "arts-commerce-wing",
    image: "assets/images/real/arts-arched-wing.jpg",
    accent: "gold",
    verified: true,
    summary:
      "Verified departments under the Humanities faculty offering undergraduate, postgraduate, and research education across languages and social sciences.",
    facilities: [
      "English, Marathi, Hindi & Sanskrit",
      "History, Economics & Political Science",
      "Geography, Philosophy & Psychology",
      "Library & Research Support"
    ],
    focusAreas: ["English & Marathi", "Hindi & Sanskrit", "History & Economics", "Political Science, Geography, Philosophy & Psychology"],
    degreePlaceholder: "B.A., M.A. & Research (Verify exact intake officially)",
    intakePlaceholder: "Refer to official admission prospectus"
  },
  {
    id: "commerce",
    code: "COM",
    faculty: "Commerce & Management",
    name: "Commerce, BBA & BCA",
    buildingId: "arts-commerce-wing",
    image: "assets/images/real/commerce-bhavan.jpg",
    accent: "sky",
    verified: true,
    summary:
      "D. J. Malpani Commerce faculty alongside management and computer applications programs equipping students for accounting, business, finance, and software careers.",
    facilities: [
      "Department of Commerce",
      "Business Economics Support",
      "Ph.D. Research Center (Commerce)",
      "Computing Access for BCA Students"
    ],
    focusAreas: ["B.Com & M.Com", "Ph.D. in Commerce", "BBA", "BCA"],
    degreePlaceholder: "B.Com., M.Com., Ph.D., BBA, BCA (Verify specializations)",
    intakePlaceholder: "Refer to official admission prospectus"
  },
  {
    id: "physics",
    code: "PHY",
    faculty: "Science & Technology",
    name: "Department of Physics",
    buildingId: "science-block",
    image: "assets/images/real/science-building.jpg",
    accent: "emerald",
    verified: true,
    summary:
      "Verified science department under B. N. Sarda Science faculty offering core theoretical and laboratory physics education.",
    facilities: ["Physics Practical Labs", "Instrumentation Setup", "Project Guidance", "DST-FIST / DBT Star Ecosystem"],
    focusAreas: ["Core Physics", "Optics & Mechanics", "Electronics Foundations", "Experimental Practicals"],
    degreePlaceholder: "B.Sc. / M.Sc. (Verify specializations officially)",
    intakePlaceholder: "Refer to official admission prospectus"
  },
  {
    id: "chemistry",
    code: "CHEM",
    faculty: "Science & Technology",
    name: "Department of Chemistry",
    buildingId: "science-block",
    image: "assets/images/real/chemistry-lab.jpg",
    accent: "emerald",
    verified: true,
    summary:
      "Core chemistry department supporting analytical, organic, inorganic, and physical chemistry learning with laboratory practicals.",
    facilities: ["Chemistry Laboratories", "Practical & Analytical Stations", "Library Reference Texts", "Research Guidance"],
    focusAreas: ["Organic Chemistry", "Inorganic Chemistry", "Physical Chemistry", "Analytical Techniques"],
    degreePlaceholder: "B.Sc. / M.Sc. (Verify specializations officially)",
    intakePlaceholder: "Refer to official admission prospectus"
  },
  {
    id: "maths-stats",
    code: "MATH",
    faculty: "Science & Technology",
    name: "Mathematics & Statistics",
    buildingId: "science-block",
    image: "assets/images/real/main-academic-courtyard.jpg",
    accent: "sky",
    verified: true,
    summary:
      "Verified department developing quantitative reasoning, pure and applied mathematics, and statistical analysis foundations.",
    facilities: ["Classroom Lecture Spaces", "Problem-Solving Sessions", "Library Reference Access", "Research Support"],
    focusAreas: ["Pure Mathematics", "Applied Mathematics", "Statistical Methods", "Data Foundations"],
    degreePlaceholder: "B.Sc. / M.Sc. (Verify specializations officially)",
    intakePlaceholder: "Refer to official admission prospectus"
  },
  {
    id: "botany",
    code: "BOT",
    faculty: "Science & Technology",
    name: "Department of Botany",
    buildingId: "science-block",
    image: "assets/images/real/botanical-garden.jpg",
    accent: "emerald",
    verified: true,
    summary:
      "Verified life-science department benefitting from Sangamner College's lush 50-acre green campus and botanical learning spaces.",
    facilities: ["Botany Practical Lab", "Botanical Flora on Campus", "DBT Star College Initiatives", "Specimen Study"],
    focusAreas: ["Plant Science", "Ecology & Biodiversity", "Microscopy Practicals", "Environmental Awareness"],
    degreePlaceholder: "B.Sc. / M.Sc. (Verify specializations officially)",
    intakePlaceholder: "Refer to official admission prospectus"
  },
  {
    id: "zoology",
    code: "ZOO",
    faculty: "Science & Technology",
    name: "Department of Zoology",
    buildingId: "science-block",
    image: "assets/images/real/biology-lab.jpg",
    accent: "emerald",
    verified: true,
    summary:
      "Verified department providing hands-on study in animal sciences, physiology, biodiversity, and life science research foundations.",
    facilities: ["Zoology Practical Lab", "Specimen & Study Collection", "Field Observations", "Academic Library Access"],
    focusAreas: ["Animal Diversity", "Physiology Basics", "Ecology & Conservation", "Laboratory Techniques"],
    degreePlaceholder: "B.Sc. / M.Sc. (Verify specializations officially)",
    intakePlaceholder: "Refer to official admission prospectus"
  },
  {
    id: "cs",
    code: "CS",
    faculty: "Science & Technology",
    name: "Department of Computer Science",
    buildingId: "computer-lab",
    image: "assets/images/real/computer-lab.jpg",
    accent: "sky",
    verified: true,
    summary:
      "Dedicated to programming, algorithms, web development, software engineering, and practical computing education using campus labs.",
    facilities: ["Computer Science Labs", "Wi-Fi Connected Classrooms", "Project Mentoring", "Digital Library Access"],
    focusAreas: ["Programming & Algorithms", "Web & Database Systems", "Software Engineering", "Electronics Interfacing"],
    degreePlaceholder: "B.Sc. (Computer Science) / M.Sc. (Verify officially)",
    intakePlaceholder: "Refer to official admission prospectus"
  },
  {
    id: "vocational-bped",
    code: "VOC",
    faculty: "Vocational & Physical Ed.",
    name: "Vocational (B.Voc) & Physical Education",
    buildingId: "sports-ground",
    image: "assets/images/real/sports-ground-panorama.jpg",
    accent: "gold",
    verified: true,
    summary:
      "Skill-based B.Voc programs (including Software Development, Accounts & Taxation) and Physical Education (B.P.Ed) leveraging the college's renowned Gymkhana.",
    facilities: ["B.Voc Software & Accounts Labs", "400m Track & Multi-Sport Grounds", "Equipped Multi-Gym", "Indoor Sports Arenas"],
    focusAreas: ["B.Voc Software Development", "B.Voc Accounts & Taxation", "Physical Education (B.P.Ed)", "Skill Development"],
    degreePlaceholder: "B.Voc / B.P.Ed (Verify exact options officially)",
    intakePlaceholder: "Refer to official admission prospectus"
  }
];

export const CAMPUS_LIFE = {
  categories: [
    {
      title: "NCC (National Cadet Corps)",
      tag: "Verified Unit",
      image: "assets/images/real/ncc-parade.jpg",
      description: "Active Senior Division & Senior Wing NCC unit (~106 SD and 54 SW cadets), conducting weekly parades, annual camps, and honored as a Best NCC Unit."
    },
    {
      title: "NSS (National Service Scheme)",
      tag: "Community Service",
      image: "assets/images/real/botanical-garden.jpg",
      description: "Social outreach, cleanliness drives, awareness rallies, and rural community engagement recognized with the Best NSS Unit Award."
    },
    {
      title: "Sports & Gymkhana Excellence",
      tag: "SPPU Recognized",
      image: "assets/images/real/gymnasium.jpg",
      description: "400m running track, outdoor team sports, archery, wrestling, fencing, mallakhamb, and multi-gym fitness — honored with SPPU Best College in Sports awards."
    },
    {
      title: "Cultural Activities & Festivals",
      tag: "Arts & Heritage",
      image: "assets/images/real/campus-assembly.jpg",
      description: "Annual cultural gatherings, youth festivals, drama, music, debate, and student stage showcases hosted across campus halls."
    },
    {
      title: "Workshops & Academic Seminars",
      tag: "Skill Building",
      image: "assets/images/real/garden-commerce-view.jpg",
      description: "Departmental conferences, guest lectures, and skill-oriented workshops aligned with autonomous curriculum growth."
    },
    {
      title: "Science, IT & Innovation Activities",
      tag: "Experiential Learning",
      image: "assets/images/real/chemistry-lab.jpg",
      description: "Exhibitions, coding activities, lab demonstrations, and project presentations across Science, Commerce, and Computer departments."
    }
  ],
  timeline: [
    { phase: "Academic Beginning (Sample Flow)", title: "Orientation & Virtual Campus Discovery", text: "New students get acquainted with departments, the Knowledge Resource Center, labs, hostels, and student units using Sangamner College 3D." },
    { phase: "Term 1 (Sample Flow)", title: "NCC/NSS Induction & Workshops", text: "Cadet enrolments, NSS awareness drives, library orientations, and department-level seminars." },
    { phase: "Winter Season (Sample Flow)", title: "Cultural Programs & Annual Gatherings", text: "Stage performances, literary competitions, exhibitions, and festive campus moments." },
    { phase: "Term 2 (Sample Flow)", title: "Sports Meets & Academic Exhibitions", text: "Track & field events on the 400m ground, science/project exhibitions, and university-level tournaments." }
  ]
};

/**
 * SAMPLE NOTICE BOARD & EVENTS
 * NOTE: Not connected to a live official feed. Always labelled as Sample Content.
 */
export const EVENTS = [
  {
    id: "ev-1",
    title: "Web & 3D Campus Website Competition Showcase",
    category: "Technical",
    month: "JAN",
    day: "18",
    location: "Seminar Hall (Sample)",
    summary: "Sample entry demonstrating interactive web design, UI/UX, and 3D campus exploration projects.",
    status: "Sample Notice"
  },
  {
    id: "ev-2",
    title: "Digital Library & INFLIBNET Orientation",
    category: "Workshops",
    month: "JAN",
    day: "25",
    location: "Central Library (Sample)",
    summary: "Sample workshop showcasing how students access N-LIST, DELNET, and e-journal resources.",
    status: "Sample Event"
  },
  {
    id: "ev-3",
    title: "Annual Cultural & Youth Festival Preview",
    category: "Cultural",
    month: "FEB",
    day: "08",
    location: "Auditorium Complex (Sample)",
    summary: "Placeholder notice for cultural competitions, music, drama, and art showcases. Verify official dates on college notice board.",
    status: "Sample Event"
  },
  {
    id: "ev-4",
    title: "400m Track & Inter-Faculty Sports Meet",
    category: "Sports",
    month: "FEB",
    day: "16",
    location: "Gymkhana Sports Ground (Sample)",
    summary: "Sample sports meet schedule covering track events, kabaddi, volleyball, and athletic relays.",
    status: "Sample Event"
  },
  {
    id: "ev-5",
    title: "NSS Green Campus & Sustainability Drive",
    category: "Announcements",
    month: "FEB",
    day: "22",
    location: "50-Acre Green Campus (Sample)",
    summary: "Sample community initiative entry — replace with official NSS circular dates before live publishing.",
    status: "Sample Notice"
  },
  {
    id: "ev-6",
    title: "NCC Annual Training & Parade Notice",
    category: "Announcements",
    month: "MAR",
    day: "05",
    location: "Campus Parade Ground (Sample)",
    summary: "Placeholder announcement demonstrating NCC unit notifications. Verify official schedules with the college NCC office.",
    status: "Sample Notice"
  },
  {
    id: "ev-7",
    title: "Science & Computer Project Exhibition",
    category: "Technical",
    month: "MAR",
    day: "14",
    location: "B. N. Sarda Science Wing (Sample)",
    summary: "Sample event inviting students to display science experiments, botanical models, and software prototypes.",
    status: "Sample Event"
  },
  {
    id: "ev-8",
    title: "Career & Competitive Exam Guidance Talk",
    category: "Workshops",
    month: "MAR",
    day: "21",
    location: "Auditorium Complex (Sample)",
    summary: "Placeholder seminar card — replace with verified guest speaker notices from sangamnercollege.edu.in.",
    status: "Sample Event"
  }
];

export const GALLERY_ITEMS = [
  { id: "g1", title: "Sangamner College Main Entrance Gate", category: "Campus", caption: "Official photograph of the main NH–50 entrance gateway bearing the college name. Source: sangamnercollege.edu.in.", image: "assets/images/real/main-entrance-gate.jpg" },
  { id: "g2", title: "Aerial View of Sangamner College Campus", category: "Campus", caption: "Authentic aerial photograph showcasing the campus buildings, central quadrangle, greenery, and sports ground edge.", image: "assets/images/real/aerial-campus.jpg" },
  { id: "g3", title: "Commerce Bhavan (वाणिज्य भवन)", category: "Buildings", caption: "The Commerce faculty building framed by manicured flowering gardens. Source: sangamnercollege.edu.in.", image: "assets/images/real/commerce-bhavan.jpg" },
  { id: "g4", title: "Garden Walkway & Commerce Wing", category: "Surroundings", caption: "Central geometric lawns, hedges, and palm trees framing the academic wing.", image: "assets/images/real/garden-commerce-view.jpg" },
  { id: "g5", title: "Main Academic Courtyard", category: "Buildings", caption: "Elevated view of the academic block overlooking palm-lined campus gardens.", image: "assets/images/real/main-academic-courtyard.jpg" },
  { id: "g6", title: "Arched Academic Wing", category: "Buildings", caption: "Signature arched verandah wing surrounded by flowering gulmohar trees and trimmed hedges.", image: "assets/images/real/arts-arched-wing.jpg" },
  { id: "g7", title: "Science Faculty Building", category: "Buildings", caption: "Exterior view of the B. N. Sarda Science academic wing. Source: sangamnercollege.edu.in.", image: "assets/images/real/science-building.jpg" },
  { id: "g8", title: "Central Library (Knowledge Resource Center)", category: "Library", caption: "Inside the Central Library with students and staff at the wooden issue counters.", image: "assets/images/real/central-library.jpg" },
  { id: "g9", title: "Library Reference & Office Wing", category: "Library", caption: "Reference collections and reading desks inside the Knowledge Resource Center.", image: "assets/images/real/library-office.jpg" },
  { id: "g10", title: "Computer Science Laboratory", category: "Labs", caption: "Students working inside the computer lab beneath the motto plaque 'Spread Knowledge unto the last'.", image: "assets/images/real/computer-lab.jpg" },
  { id: "g11", title: "Chemistry Laboratory", category: "Labs", caption: "Hands-on practical session inside the college chemistry laboratory.", image: "assets/images/real/chemistry-lab.jpg" },
  { id: "g12", title: "Biology & Zoology Microscopy Lab", category: "Labs", caption: "Microscopy workstations and preserved specimen cabinets in the life-science laboratory.", image: "assets/images/real/biology-lab.jpg" },
  { id: "g13", title: "Gymkhana & Gymnasium Building", category: "Sports", caption: "Exterior view of the college Gymnasium surrounded by mature shade trees.", image: "assets/images/real/gymnasium.jpg" },
  { id: "g14", title: "400m Sports Ground & Athletic Track", category: "Sports", caption: "Panoramic view of Sangamner College's expansive outdoor athletic ground and track.", image: "assets/images/real/sports-ground-panorama.jpg" },
  { id: "g15", title: "NCC Parade & Student Assembly", category: "Events", caption: "NCC cadets and students lined up during an official campus parade.", image: "assets/images/real/ncc-parade.jpg" },
  { id: "g16", title: "Campus Courtyard Student Gathering", category: "Events", caption: "Students assembled in the central open quadrangle between academic wings.", image: "assets/images/real/campus-assembly.jpg" },
  { id: "g17", title: "Central Landscaped Garden", category: "Surroundings", caption: "Elevated view of the circular manicured garden and pedestrian walkways.", image: "assets/images/real/central-garden.jpg" },
  { id: "g18", title: "Botanical Garden Walkway", category: "Surroundings", caption: "Lush botanical path featuring cycads, palms, and brick-edged greenery.", image: "assets/images/real/botanical-garden.jpg" },
  { id: "g19", title: "Tree-Lined Green Campus Avenue", category: "Surroundings", caption: "Peaceful shaded pathway inside the 50-acre eco-friendly green campus.", image: "assets/images/real/green-avenue.jpg" },
  { id: "g20", title: "On-Campus Hostel Courtyard", category: "Buildings", caption: "Residential hostel wing featuring the distinctive blue jali stair tower and courtyard shrubs.", image: "assets/images/real/hostel-courtyard.jpg" }
];
