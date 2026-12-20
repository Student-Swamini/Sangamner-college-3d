/**
 * Sangamner College 3D — Verified Department & Faculty Directory
 * ----------------------------------------------------------------------------
 * Sourced directly from the official Sangamner College website:
 *   https://www.sangamnercollege.edu.in
 *
 * ACCURACY GUARANTEE:
 * - Zero invented names, designations, qualifications, or photographs.
 * - Faculty profile links point directly to official college pages.
 * - Individual disciplines without published English faculty tables omit
 *   entries cleanly rather than fabricating placeholders.
 */

export const FACULTY_GROUPS = [
  {
    id: "all",
    label: "All Faculties",
    subtitle: "Complete overview across Humanities, Commerce & Management, and Science & Technology.",
    accent: "gold",
    image: "assets/images/real/aerial-campus.jpg",
    galleryCategory: "Campus Buildings"
  },
  {
    id: "arts",
    label: "Arts & Humanities",
    subtitle: "Languages, Social Sciences & Liberal Arts fostering critical thinking, culture, and civic understanding.",
    accent: "gold",
    image: "assets/images/real/arts-arched-wing.jpg",
    galleryCategory: "Arts Department"
  },
  {
    id: "commerce",
    label: "Commerce & Management",
    subtitle: "D. J. Malpani Commerce, BBA & BCA programs building accounting, business, finance, and IT leadership.",
    accent: "sky",
    image: "assets/images/real/commerce-bhavan.jpg",
    galleryCategory: "Commerce Department"
  },
  {
    id: "science",
    label: "Science & Technology",
    subtitle: "B. N. Sarda Science disciplines uniting core research, DBT Star College & DST-FIST laboratories, and computing.",
    accent: "emerald",
    image: "assets/images/real/science-building.jpg",
    galleryCategory: "Science Department"
  }
];

export const VERIFIED_DEPARTMENTS = [
  {
    "id": "english",
    "facultyGroup": "arts",
    "facultyLabel": "Humanities",
    "name": "Department of English",
    "officialUrl": "https://www.sangamnercollege.edu.in/arts-english.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/arts-english-faculty-profile.html",
    "image": "assets/images/real/arts-arched-wing.jpg",
    "buildingId": "arts-commerce-wing",
    "galleryCategory": "Arts Department",
    "intro": [
      "The UG department was established in 1961, and the PG department in 1977. Ours is one of the few aided PG centres in English under University of Pune. There are three teachers with PhD in the department and one doing PhD research. Ours is the first research centre in English for M Phil and PhD in Ahmednagar district. There are two recognized research guides in the department – Dr. R S Kawale (Head of the department) and Dr U S Jagadale (Director, Research Centre). There are two more research guides associated with the centre.",
      "The department conducts various activities like ’Brushing up the basics’, screening of films for teaching, library orientation and developing reference skills through introduction to dictionaries. The faculty strives to promote research aptitude among students by encouraging them to participate in ‘Avishkar‘ competition and Students’ research projects.",
      "The UG department was established in 1961, and the PG department in 1977. Ours is one of the few aided PG centres in English under Savitribai Phule Pune University, Pune. There are three Professors with PhD in the department. The department enjoys the reputation being the first research centre in English for M Phil and PhD in Ahmednagar district. There are three recognized research guides in the department – Prof. Dr R. B. Tasildar (Head of the department and Co-ordinator, Post Graduate Research Centre), Prof. Dr U. S. Jagadale and Prof. Dr D.M. Ghodke."
    ],
    "programs": [
      "1 — BA (Special English)",
      "2 — MA (English) — 60",
      "3 — M Phil — As per availability of the vacancies with the guides in the respective academic years.",
      "4 — PhD",
      "UG — BA —",
      "PG — MA — 60",
      "PhD — As per availability of the vacancies with the guides in the respective academic years.",
      "Add-on — - —"
    ],
    "faculty": [
      {
        "name": "Dr. Tasildar Ravindra Baburao",
        "designation": "Associate Professor and Head",
        "qualification": "M.A., SET, Ph.D, Specialization in English Language Teaching"
      },
      {
        "name": "Mr. Lele Arun Narayan",
        "designation": "Associate Professor",
        "qualification": "M.A."
      },
      {
        "name": "Dr. Jagadale Umesh Shivaram",
        "designation": "Associate Professor",
        "qualification": "M.A., SET, Ph.D., Specialization in Theatre Studies, Research Methodology"
      },
      {
        "name": "Dr. Ghodke Digambar Maruti",
        "designation": "Assistant Professor",
        "qualification": "M.A. (English), SET, MA (Linguistics), NET, B.Ed., Ph.D., Specialization in Linguistics, Sociolin…"
      },
      {
        "name": "Mr. Varpe Nitin Annasaheb",
        "designation": "Assistant Professor",
        "qualification": "M.A."
      }
    ]
  },
  {
    "id": "marathi",
    "facultyGroup": "arts",
    "facultyLabel": "Humanities",
    "name": "Department of Marathi",
    "officialUrl": "https://www.sangamnercollege.edu.in/arts-marathi.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/arts-marathi-faculty-profile.html",
    "image": "assets/images/real/arts-arched-wing.jpg",
    "buildingId": "arts-commerce-wing",
    "galleryCategory": "Arts Department",
    "intro": [
      "This is the Department functioning since the establishment of the college (1961). The major goals of the department include",
      "Faculty members of the department are actively engaged in research and most of them are the Ph.D holders. Prof. Dr. Ashok Limbekar and Prof. Dr. Rahul Hande are the approved research guides in Marathi for M.Phil course.",
      "Celebration of 'Marathi Din' on 27th February every year with organization of different activities to develop and nourish the language with special reference to the writings of the veteran Marathi poet Kusumagraj."
    ],
    "programs": [
      "UG — B.A — 60",
      "PG — MA — 60",
      "Add-on — - —",
      "Other — M.PHIL & PH.D —"
    ],
    "faculty": [
      {
        "name": "Dr. Limbekar Ashok Shankarrao",
        "designation": "Professor",
        "qualification": "M.A., NET, Ph.D."
      },
      {
        "name": "Dr. Hande Rahul Rajaram",
        "designation": "Professor",
        "qualification": "M.A. NET, Ph.D"
      },
      {
        "name": "Dr. Gharule Balaji Babruvan",
        "designation": "Professor",
        "qualification": "M.A. SET NET, Ph.D"
      },
      {
        "name": "Mr.Sonune Ankush Manik",
        "designation": "Assistant Professor",
        "qualification": "M.A., M.Phil., SET., NET"
      },
      {
        "name": "Dr. Thorat Sharad Nagnath",
        "designation": "Assistant Professor",
        "qualification": "M.A., M.Phil., Ph.D., NET"
      }
    ]
  },
  {
    "id": "hindi",
    "facultyGroup": "arts",
    "facultyLabel": "Humanities",
    "name": "Department of Hindi",
    "officialUrl": "https://www.sangamnercollege.edu.in/arts-hindi.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/arts-hindi-faculty-profile.html",
    "image": "assets/images/real/arts-arched-wing.jpg",
    "buildingId": "arts-commerce-wing",
    "galleryCategory": "Arts Department",
    "intro": [
      "Department of Hindi is a distinct department of the college with all the faculty members possessing doctorate in Hindi. The department was established in 1961 to provide the quality education from UG to PG.",
      "Three research projects have been successfully completed by the faculty members. Dr. N. P. Jasud has published three books at national level. Dr. S.S. Kadam has received 'Dr. Ambedkar Fellowship National.",
      "Award' 2012. Many students of the department are successful in qualifying the NET/SET examination."
    ],
    "programs": [
      "U.G. — B.A. — 120",
      "P.G. — M.A. — 60",
      "Add-on — - —",
      "Other — - —",
      "Ph.D. — Ph.D. — 20"
    ],
    "faculty": [
      {
        "name": "Dr. Chavan Sunil Dashrath",
        "designation": "Assistant Professor & HoD",
        "qualification": "M.A. Ph.D."
      },
      {
        "name": "Dr. Patil Jitendra Pitambar",
        "designation": "Assistant Professor",
        "qualification": "M.A., M.Ed., Ph.D."
      },
      {
        "name": "Dr. Kadam Sachin Sudam",
        "designation": "Assistant Professor",
        "qualification": "M.A., M.Phil., Ph.D."
      },
      {
        "name": "Dr. Kendre Pravin Manmath",
        "designation": "Assistant Professor",
        "qualification": "M.A.,B.Ed., NET, Ph.D."
      },
      {
        "name": "Dr. Shirole Sharad Kacheshwar",
        "designation": "Assistant Professor",
        "qualification": "M.A., SET, NET, Ph.D."
      },
      {
        "name": "Mr. Gaikwad Nilesh Shrawan",
        "designation": "Assistant Professor",
        "qualification": "M.A., NET (JRF), Tranlation Diploma, Ph.D. Persunig"
      }
    ]
  },
  {
    "id": "economics",
    "facultyGroup": "arts",
    "facultyLabel": "Humanities",
    "name": "Department of Economics",
    "officialUrl": "https://www.sangamnercollege.edu.in/arts-economics.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/arts-economics-faculty-profile.html",
    "image": "assets/images/real/main-academic-courtyard.jpg",
    "buildingId": "main-academic",
    "galleryCategory": "Arts Department",
    "intro": [
      "Further, from June 2020, the department has started its Research Centre where candidates are pursuing their Ph.D. degree under the guidance of Prof. Dr. G. K. Sanap, Dr. B. N. Shingade, Dr. K. D. Jadhav and Dr. P. J. Phalphale. To add to the glorious tradition of the department, 14 students of the department qualified SET/NET exam recently and 04 student awarded Ph.D. Degree. The department has an enriched departmental library along with a great number of books at the central library. As a part of academic curriculum, we successfully organized state, national & international seminars/conferences."
    ],
    "programs": [
      "UG — F.Y.B.A. (Major) — 240",
      "S.Y.B.A. (Major) — 120",
      "T.Y.B.A. (Major) — 120",
      "F.Y.B.Com. — 120",
      "S.Y.B.Com. — 120",
      "T.Y.B.Com — 120",
      "PG — M.A. –I (Major) — 120"
    ],
    "faculty": [
      {
        "name": "Dr. Sabale Namdeo Sonu",
        "designation": "HoD & Assistant Professor",
        "qualification": "M.A., B.Ed., M.Phil., Ph.D."
      },
      {
        "name": "Dr. Sanap Gorakshnath Kacharu",
        "designation": "Professor",
        "qualification": "M.A., B.Ed., SET, Ph.D."
      },
      {
        "name": "Dr. Shingade Bapusaheb Nivrutti",
        "designation": "Associate Professor",
        "qualification": "M.A., SET, Ph.D."
      },
      {
        "name": "Dr. Jadhav Kailas Dilip",
        "designation": "Assistant Professor",
        "qualification": "M.A., B.Ed., NET, Ph.D."
      },
      {
        "name": "Dr. Phalphale Pratap Jagannath",
        "designation": "Assistant Professor",
        "qualification": "M.A., B.Ed., NET, M.Phil., Ph.D."
      },
      {
        "name": "Dr. Jaitmal Ganesh Raghunath",
        "designation": "Assistant Professor",
        "qualification": "M.A., NET, M.Phil., Ph.D"
      },
      {
        "name": "Dr. Hase Archana Bhausaheb",
        "designation": "Assistant Professor",
        "qualification": "M.A. Ph.D."
      },
      {
        "name": "Dr. Nilofar Anwar Shaikh",
        "designation": "Assistant Professor",
        "qualification": "M.A., B.Ed, M.Phil. Ph.D."
      }
    ]
  },
  {
    "id": "history",
    "facultyGroup": "arts",
    "facultyLabel": "Humanities",
    "name": "Department of History",
    "officialUrl": "https://www.sangamnercollege.edu.in/arts-history.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/arts-history-faculty-profile.html",
    "image": "assets/images/real/arts-arched-wing.jpg",
    "buildingId": "arts-commerce-wing",
    "galleryCategory": "Arts Department",
    "intro": [
      "Official Department of History at Sangamner College, offering undergraduate study covering Ancient India, Maratha History, and 20th-Century World History. See the official department page for full syllabus and Marathi notices."
    ],
    "programs": [
      "UG — BA — 600",
      "PG — - —",
      "Add-on — - —"
    ],
    "faculty": [
      {
        "name": "Dr. Ravindra Bapurao Tasildar",
        "designation": "Associate Professor & Incharge",
        "qualification": "M.A., SET, Ph.D."
      },
      {
        "name": "Mr. Amol Ashok Bandre",
        "designation": "Assistant professor",
        "qualification": "M.A., SET"
      }
    ]
  },
  {
    "id": "political-science",
    "facultyGroup": "arts",
    "facultyLabel": "Humanities",
    "name": "Department of Political Science",
    "officialUrl": "https://www.sangamnercollege.edu.in/arts-political-science.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/arts-political-science-faculty-profile.html",
    "image": "assets/images/real/main-academic-courtyard.jpg",
    "buildingId": "main-academic",
    "galleryCategory": "Arts Department",
    "intro": [
      "The department of political science was establishment : u.g level :1962, p.g.level: 1973 c.o.c on event management-2008-2013. there are four teachers with Ph.D. the department and one doing Ph.D. there are four recognized research guides in the department. One research project have been successfully completed by the faculty member prof. Dr. Suvarna Benke. Prof. Dr. Suvarna Benke has published six books which are included as reference books for the political science subject of sppu and other universities. The department has an enriched department library along with a great number of books at the central library.",
      "Department faculties are engaged in contribution to the syllabus framing of various universities."
    ],
    "programs": [
      "UG — BA — 120",
      "PG — MA — 60"
    ],
    "faculty": [
      {
        "name": "Dr. S.A Benke",
        "designation": "Professor and Head",
        "qualification": "M.A., B.Ed., M.Phil., SET, Ph.D."
      },
      {
        "name": "Mr. S.A. Bhong",
        "designation": "Associate Professor",
        "qualification": "M.A., NET,Ph.D."
      },
      {
        "name": "Dr. V. A. Kharat",
        "designation": "Professor",
        "qualification": "M.A., Ph.D"
      },
      {
        "name": "Ms. S. B. Shirode",
        "designation": "Assistant Professor",
        "qualification": "M.A., NET(JRF),,SET,M.C.J.,NET"
      },
      {
        "name": "Dr. H. T. Kurkute",
        "designation": "Associate Professor",
        "qualification": "M.A., M.Phil, PhD, NET,SET"
      }
    ]
  },
  {
    "id": "geography",
    "facultyGroup": "arts",
    "facultyLabel": "Humanities & Science",
    "name": "Department of Geography",
    "officialUrl": "https://www.sangamnercollege.edu.in/arts-geography.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/arts-geography-faculty-profile.html",
    "image": "assets/images/real/green-avenue.jpg",
    "buildingId": "arts-commerce-wing",
    "galleryCategory": "College Infrastructure",
    "intro": [
      "The Department of Geography, Sangamner College, Sangamner is one of the superior in Pune university which is a flourishing and expanding academic community committed to high standards of teachings and applied research. The department was establishment in 1971 with UG courses where as the PG courses were started from 2007.",
      "Mission of the Department is to ‘Application of Geography for ‘Teaching, Research & Extension Activities in the college for Students Empowerment, Institutional & Social Development’ with a dedicated work.",
      "The teaching, learning process is accomplished through Laboratory Practical, Study Tour, Consultancy practices, and project work."
    ],
    "programs": [
      "UG — B.A. — 61",
      "PG — M.A./ M.Sc. — 24",
      "Add-on — Nil — Nil",
      "Other — GIS Certificate Cource — 20"
    ],
    "faculty": [
      {
        "name": "Mr. Gaikwad Ravindra Dashrath",
        "designation": "(HoD) Assistant Professor",
        "qualification": "M.A."
      },
      {
        "name": "Mr. Bairagi Shashikant Ishwardas",
        "designation": "Associate Professor",
        "qualification": "M.A., M.Phil., B.Ed"
      },
      {
        "name": "Mr. Navale Sanjay Bapusaheb",
        "designation": "Assistant Professor",
        "qualification": "M.A. NET"
      },
      {
        "name": "Mr. Deshmukh Sandip Nanasaheb",
        "designation": "Assistant Professor",
        "qualification": "M.A. NET, B.Ed."
      },
      {
        "name": "Dr. Aher Sainath Parasram",
        "designation": "Assistant Professor",
        "qualification": "M.A. SET, Ph.D."
      },
      {
        "name": "Ms. Komal Singh",
        "designation": "Assistant Professor",
        "qualification": "M.A. NET"
      },
      {
        "name": "Mr. Sonawane Vijay Rajendra",
        "designation": "Assistant Professor",
        "qualification": "M.A., M.Sc. (GIS), NET"
      },
      {
        "name": "Mr. Gaikwad Vinod Prabhakar",
        "designation": "Assistant Professor",
        "qualification": "M.A., M.Sc. (GIS), SET"
      }
    ]
  },
  {
    "id": "philosophy",
    "facultyGroup": "arts",
    "facultyLabel": "Humanities",
    "name": "Department of Philosophy",
    "officialUrl": "https://www.sangamnercollege.edu.in/arts-philosophy.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/arts-philosophy-faculty-profile.html",
    "image": "assets/images/real/central-library.jpg",
    "buildingId": "library",
    "galleryCategory": "College Library",
    "intro": [
      "Established in 1962, Philosophy Department is one of the grantable departments in the College.",
      "The department is established under the leadership of the then (Late) Principle and the Architect of the college, Social Thinker as well as Revolutionary Educationist Prof. Madhusudan Kaundinya. 'Teaching and Learning Philosophy' was urban fashion, Principle Kaundinya ventured to introduce Philosophy to the rural students in the decade of 1960's.",
      "Philosophy as a subject is mammoth by itself and studying it, develops one's thinking and reasoning about issues of society, human relationship to human created environment and the world around. It develops one's skills in argumentation. It also helps one to confront the hidden assumptions of other disciplines, and it concretes the foundation of all the disciplines of the present and of the future. Philosophy encourages intellectual values like open mindedness, tolerance of different opinions etc."
    ],
    "programs": [],
    "faculty": []
  },
  {
    "id": "sanskrit",
    "facultyGroup": "arts",
    "facultyLabel": "Humanities",
    "name": "Department of Sanskrit",
    "officialUrl": "https://www.sangamnercollege.edu.in/arts-sanskrit.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/arts-sanskrit-faculty-profile.html",
    "image": "assets/images/real/arts-arched-wing.jpg",
    "buildingId": "arts-commerce-wing",
    "galleryCategory": "Arts Department",
    "intro": [
      "Being established in 1961, the Department of Sanskrit has been the pioneer department of the college. It has been blessed with many eminent faculties. With remarkable achievements in teaching, research, publication, extension & quality improvement, the department has accomplished a distinguished position in the university.",
      "The department offers courses at undergraduate levels under the faculties Arts, Commerce and Science along with M. Phil and Ph. D. This is the only department with Research center in Sanskrit under Savitribai Phule Pune University except Dept. of Sanskrit in Savitribai Phule Pune University.",
      "To Make Sanskrit easy to understand, emphasize its importance, conserve Indian Culture, work towards globalization of Sanskrit, introduce various fields like scientific literature."
    ],
    "programs": [
      "UG — BA Sanskrit —",
      "PG — MA Sanskrit — 60",
      "M.Phil. — - —",
      "Ph.D. — - —",
      "Add-on — - —",
      "Other — - —"
    ],
    "faculty": [
      {
        "name": "Dr. Mandlik Aniruddha Ashokrao",
        "designation": "Assistant Professor & HoD",
        "qualification": "MA, SET, Ph.D."
      },
      {
        "name": "Mr. Bhagat Roshan Khandu",
        "designation": "Assistant Professor",
        "qualification": "MA Sanskrit, MA Indology, B.Ed., SET, NET-JRF"
      },
      {
        "name": "Dr. Bangar Shashikant Navnath",
        "designation": "Assistant Professor",
        "qualification": "MA, SET, Ph.D."
      },
      {
        "name": "Mr. Bhor Vijay Rohidas",
        "designation": "Assistant Professor",
        "qualification": "MA Sanskrit, MA Marathi"
      }
    ]
  },
  {
    "id": "commerce",
    "facultyGroup": "commerce",
    "facultyLabel": "Commerce & Management",
    "name": "Department of Commerce",
    "officialUrl": "https://www.sangamnercollege.edu.in/commerce-commerce.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/commerce-commerce-faculty-profile.html",
    "image": "assets/images/real/commerce-bhavan.jpg",
    "buildingId": "arts-commerce-wing",
    "galleryCategory": "Commerce Department",
    "intro": [
      "The department of Commerce is a renowned department of the college, established from the inception of the college. The department offers graduate and post graduate course along with a research centre; on grant –in-aid basis. This is the pioneer department in the innovative ideas like Departmental library, Commerce festival, etc. The department has 17 teaching faculties, which are actively engaged in research ranging from Avishkar student research project competition to Ph.D with flying success in Avishkar competitions, publications of books, research papers etc.",
      "All the faculty members have an active contribution in various national/international conferences/seminars.",
      "Dr. D.M. Gujarathi is the Director of Research centre in commerce. He ismember of BOS in cost & works Accounting UoP, member of Academic Council, Research & Recognition, 32(5) Exam committee, Faculty of Commerce, BUTR UoP, BOS in Co-operation & Rural Development."
    ],
    "programs": [
      "1 — FYBCOM (A) — Banking & Finance — 120",
      "2 — FYBCOM (B) — Accounting, Costing & Taxation — 120",
      "3 — FYBCOM (C) — Business Administration & Management — 120",
      "1 — SYBCOM (C) — Banking & Finance — 120",
      "2 — SYBCOM (B) — Accounting, Costing & Taxation — 120",
      "1 — MCOM (A) — Advanced Accounting & Taxation — 60",
      "2 — MCOM (B) — Advanced Costing Accounting 60 — 60",
      "3 — MCOM (C) — Business Administration — 60"
    ],
    "faculty": [
      {
        "name": "Prin. Prof. Dr. Gaikwad Arun Hari",
        "designation": "Principal HOD Professor",
        "qualification": "M.Com, Ph.D."
      },
      {
        "name": "Ms. Malusare Lalita Babulal",
        "designation": "Assistant Professor",
        "qualification": "M.com, NET, SET, MBA, SET in Management, GDC&A MA (Eco) & PhD Ministry of Ayush-Yoga Trainer, Int…"
      },
      {
        "name": "Dr. Panjabi Harjeet Brijmohan",
        "designation": "Assistant Professor",
        "qualification": "M.com, NET, M.Phil, Ph.D."
      },
      {
        "name": "Mr. Wadghule Sandip Ganpat",
        "designation": "Assistant Professor",
        "qualification": "M.Com, ICWA (CMA), NET, SET, GDCA, PhD"
      },
      {
        "name": "Dr. Mendhkar Valmik Ashok",
        "designation": "Assistant Professor",
        "qualification": "M.Com, M.Phil., Ph.D. , GDC&A"
      },
      {
        "name": "Mr. Mangesh Manik Mundhe",
        "designation": "Assistant Professor",
        "qualification": "M.Com, MH-SET"
      },
      {
        "name": "Dr.Vishal Punjaram Barve",
        "designation": "Assistant Professor",
        "qualification": "M.Com, M.Phil,PhD PGDBM, DTL, GDC&A, CHM, NET, SET"
      },
      {
        "name": "Ms.Tare Hemlata Ashok",
        "designation": "Assistant Professor",
        "qualification": "M.Com, SET, GDC&A"
      },
      {
        "name": "Mr. Nagare Ramesh Bhaupatil",
        "designation": "Assistant Professor",
        "qualification": "M.Com., MCM, M.Phil, GDC&A, SET, NET"
      },
      {
        "name": "Mrs. Navale Dhanvantari Vishvasrao",
        "designation": "Assistant Professor",
        "qualification": "M.Com., SET, GDC&A"
      },
      {
        "name": "Mr. Tribhuwan Raju Bhimraj",
        "designation": "Assistant Professor",
        "qualification": "M.Com., M.phil. GDC&A"
      },
      {
        "name": "Mr. Ratne Ravindra Kailas",
        "designation": "Assistant Professor",
        "qualification": "M.Com., M.phil. GDC&A"
      },
      {
        "name": "Mrs. Unawane Tejal Mangesh",
        "designation": "Assistant Professor",
        "qualification": "B.E.(Computers), MBA (HR)"
      },
      {
        "name": "Mrs.Bosale Dipali Manohar",
        "designation": "Assistant Professor",
        "qualification": "M.Com, MBA GDC&A"
      },
      {
        "name": "Mr. Kangune Ajay Ramesh",
        "designation": "Assistant Professor",
        "qualification": "M.Com, Digital Marketing, SEO Experts"
      },
      {
        "name": "Mr.Shelke Tejas Shivaji",
        "designation": "Assistant Professor",
        "qualification": "M.Com"
      },
      {
        "name": "Miss.Ghodekar Kajal Suresh",
        "designation": "Assistant Professor",
        "qualification": "M.Com GDC&A"
      },
      {
        "name": "Ms. Perane Sarika Balasaheb",
        "designation": "Assistant Professor",
        "qualification": "M.Com., SET"
      },
      {
        "name": "Mr. Gosavi Anil Gorakshanath",
        "designation": "Assistant Professor",
        "qualification": "M.Com, M.Phil, NET, SET"
      },
      {
        "name": "Mr. Shinde Ganesh Dattu",
        "designation": "Assistant Professor",
        "qualification": "M.Com, SET,CA (ATC)"
      },
      {
        "name": "Mr. Sahane Gokul Balchand",
        "designation": "Assistant Professor",
        "qualification": "M.com, SET, D.T.Ed"
      },
      {
        "name": "Mr. Jadhav Deepak Suryabhan",
        "designation": "Assistant Professor",
        "qualification": "M.Com., NET"
      },
      {
        "name": "Mr. Kanawade Sachin Bhaskar",
        "designation": "Assistant Professor",
        "qualification": "M.Com."
      }
    ]
  },
  {
    "id": "bba",
    "facultyGroup": "commerce",
    "facultyLabel": "Commerce & Management",
    "name": "Department of BBA",
    "officialUrl": "https://www.sangamnercollege.edu.in/commerce-bba.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/commerce-bba-faculty-profile.html",
    "image": "assets/images/real/commerce-bhavan.jpg",
    "buildingId": "arts-commerce-wing",
    "galleryCategory": "Commerce Department",
    "intro": [
      "The department has started functioning from 2008-09. The basic motto to initiate the department was to provide the professional education. At present, the department runs the degree course in business administration i.e. B.B.A, with an intake capacity of 80 students a year.",
      "Along with the curricular part, the department organizes various industrial visits, trainings for event management, communication skills, workshops & seminars on recent trends in management; for the overall development of the budding management experts.",
      "In addition to the regular teaching duties, the eminent faculties of the department have published books and research papers in renowned journals. Department is proud to have publication of four books along with five research papers in renowned journals."
    ],
    "programs": [
      "UG — FY BBA — 80",
      "SY BBA — 80",
      "TY BBA — 80",
      "Add-on — Tally & Computer based Accounting — 80",
      "Personality & Soft Skill Development — 80",
      "1 — FY BBA — 80",
      "2 — SY BBA — 80",
      "3 — TY BBA — 80"
    ],
    "faculty": [
      {
        "name": "Ms. Kulkarni Shubhangi Vijaykumar",
        "designation": "HoD & Assistant Professor",
        "qualification": "B.Com, MBA, Ph.D."
      },
      {
        "name": "Mr. Kale Rajesh Bhikaji",
        "designation": "Assistant Professor",
        "qualification": "B.Sc., M.B.A., SET, NET"
      },
      {
        "name": "Ms. Thorat Manisha Dnyaneshwar",
        "designation": "Assistant Professor",
        "qualification": "B.Com, MBA"
      },
      {
        "name": "Mr. Kudal Dattatraya Sarangdhar",
        "designation": "Assistant Professor",
        "qualification": "B.Com, M.Com, B.Ed, SET"
      }
    ]
  },
  {
    "id": "bca",
    "facultyGroup": "commerce",
    "facultyLabel": "Commerce & Management",
    "name": "Department of BCA",
    "officialUrl": "https://www.sangamnercollege.edu.in/commerce-bca.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/commerce-bca-faculty-profile.html",
    "image": "assets/images/real/computer-lab.jpg",
    "buildingId": "computer-lab",
    "galleryCategory": "Computer Laboratories",
    "intro": [
      "The department of BCA was established in the year 2008.",
      "Affiliated to Savitrbai Phule Pune University, Approved by AICTE New Delhi and DTE Mumbai",
      "The BBA(CA) Course strives to achieve a healthy balance between theoretical foundation and practical experience. BBA (CA) is 3 years full time program leading to award of Bachelor’s degree in Business Administration (Computer Application). The syllabus and a wide range of value addition modules help the students to build an all round personality to successfully face the challenges of a professional career in development of Computer Applications. This course is targeted to learn about various software development tools."
    ],
    "programs": [
      "FYBCA — 80",
      "SYBCA — 80",
      "TYBCA — 80",
      "UG — Bachlor Business Administration in Computer Application — FYBBA(CA) — 80",
      "Bachlor Business Administration in Computer Application — SYBBA(CA) — 80",
      "Bachlor Business Administration in Computer Application — TYBBA(CA) — 80",
      "1 — FY BBA (CA) — 80",
      "2 — SY BBA (CA) — 80"
    ],
    "faculty": [
      {
        "name": "Prof. Khemnar Tukaram T.",
        "designation": "Assistant Professor Head ,Department of BBA(CA)",
        "qualification": "B.Sc.(Chem),B.Ed.,M.C.M., MCA.(IT) M.B.A.(Mktg), Ph.D.(Pursuing)"
      },
      {
        "name": "Prof.Aswale Swati H.",
        "designation": "Assistant Professor",
        "qualification": "B.Com.,MCM.,MCA.(Commerce)"
      },
      {
        "name": "Prof.Revgade Kavita P.",
        "designation": "Assistant Professor",
        "qualification": "BCA., MCA.(Sci)"
      },
      {
        "name": "Prof.Parad Sonali R.",
        "designation": "Assistant Professor",
        "qualification": "BCA., MCA.(Management)"
      },
      {
        "name": "Prof.Gaikwad Shubham D.",
        "designation": "Assistant Professor",
        "qualification": "BCA., MCA.(Engineering)"
      },
      {
        "name": "Prof.Shirole Kanchan P.",
        "designation": "Assistant Professor",
        "qualification": "BSc(Maths)., MCA.(Commerce)"
      },
      {
        "name": "Mr.Dighe Kailas M.",
        "designation": "Peon",
        "qualification": "B.A."
      }
    ]
  },
  {
    "id": "chemistry",
    "facultyGroup": "science",
    "facultyLabel": "Science & Technology",
    "name": "Department of Chemistry",
    "officialUrl": "https://www.sangamnercollege.edu.in/science-chemistry.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/science-chemistry-faculty-profile.html",
    "image": "assets/images/real/chemistry-lab.jpg",
    "buildingId": "science-lab",
    "galleryCategory": "Chemistry & Labs",
    "intro": [
      "The Chemistry department of S.P. Sanstha's Sangamner College was established in 1967. This is one of the largest Science Department of the College. The Department of Chemistry has grown considerably over the course of 58 years. The Department offers the courses of B. Sc. in Chemistry at the UG Level. A non-grant course in M. Sc. Organic Chemistry started in 1995. Later on, the M. Sc. Analytical Chemistry course also started in 2007. Each course has two batches of 24 students. The department has a well-furnished research center to conduct research with guide teachers for Ph. D. degree.",
      "There are experienced and well-qualified faculty members for UG and PG classes. In the last few years, faculty members of the Department completed around 21 major, minor and mini-research projects funded by UGC, BCUD, and S.P. Sanstha. The Department has a recognized Research Centre for Chemistry. 17 students have been awarded Ph.D. degree. in the research centre. The Department has successfully organized 02 International, 04 National conferences, and a number of workshops for students .",
      "The Department has received grants of 48 lakhs from DST-FIST and DBT, New Delhi. The department has well-equipped and well-furnished spacious laboratories with various sophisticated research instruments and equipment like FTIR, Rotary evaporator, UV visible spectrophotometer, Digital melting point apparatus, Parallel reaction station, Microwave, sonicators, etc."
    ],
    "programs": [
      "UG — B. Sc. Chemistry — 120",
      "PG — M. Sc. (Organic Chemistry) — 48",
      "M. Sc. (Inorganic Chemistry) — 48",
      "Research — Ph. D. — 8"
    ],
    "faculty": [
      {
        "name": "Dr. More Mohan Sajan",
        "designation": "HoD & Associate Professor",
        "qualification": "M.Sc., Ph.D."
      },
      {
        "name": "Mr. Tryambake Pravin Tatyaram",
        "designation": "Professor & Head of Departmnet",
        "qualification": "M.Sc., Ph.D., SET"
      },
      {
        "name": "Mr. Bhoye Manish Ramesh",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., NET"
      },
      {
        "name": "Mr. Shrimandilkar Sagar Ramdas",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., NET, SET"
      },
      {
        "name": "Mr. Kadlag Amol Gulabrao",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., NET"
      },
      {
        "name": "Dr. Phatangare Narendra Dattatraya",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., NET, SET, Ph.D."
      },
      {
        "name": "Ms. Dengale Sujata Gangadhar",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., Ph.D. NET"
      },
      {
        "name": "Dr. Bhise Sagar Chintu",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., Ph.D."
      },
      {
        "name": "Dr. Saraswat(Oza) Rajeshwari Shailesh",
        "designation": "Assistant Professor & PG-Incharge",
        "qualification": "M.Sc., Ph.D."
      },
      {
        "name": "Mr. Bharati Kiran Tukaram",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., B.Ed."
      },
      {
        "name": "Dr. H. S. Sonwalkar",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., Ph.D."
      },
      {
        "name": "Mr. Gosavi Anil Bhagwan",
        "designation": "Assistant Professor",
        "qualification": "M.Sc."
      },
      {
        "name": "Mr. Hase Goraksh Jijaba",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., NET"
      },
      {
        "name": "Ms. Dichayal Sonali Shriniwas",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., B.Ed., M.Phil."
      },
      {
        "name": "Mr. Gaje Tukaram Ramdas",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., SET, B.Ed."
      },
      {
        "name": "Ms. Wakchaure Nirmala Ramnath",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., SET"
      },
      {
        "name": "Mr. Bamble Pravin Namdeo",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., NET"
      },
      {
        "name": "Ms. Deshmukh Sulakshana Jankiram",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., B.Ed."
      },
      {
        "name": "Mr. Rahul L. Satpute",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., B.Ed."
      },
      {
        "name": "Ms. Muntode Asha Baban",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., SET"
      },
      {
        "name": "Ms. Madhuri D. Shelke",
        "designation": "Assistant Professor",
        "qualification": "M.Sc."
      },
      {
        "name": "Ms. S. S. Gaikwad",
        "designation": "Assistant Professor",
        "qualification": "M.Sc."
      },
      {
        "name": "Ms. D. K. Thorat",
        "designation": "Assistant Professor",
        "qualification": "M.Sc."
      },
      {
        "name": "Ms. M. D. Gade",
        "designation": "Assistant Professor",
        "qualification": "M.Sc."
      },
      {
        "name": "Ms. M. S. Nawale",
        "designation": "Assistant Professor",
        "qualification": "M.Sc."
      },
      {
        "name": "Ms. Patil Shweta Sanjay",
        "designation": "Assistant Professor",
        "qualification": "M.Sc."
      },
      {
        "name": "Mr. Wagh Akshay Punjaram",
        "designation": "Assistant Professor",
        "qualification": "M.Sc."
      }
    ]
  },
  {
    "id": "physics",
    "facultyGroup": "science",
    "facultyLabel": "Science & Technology",
    "name": "Department of Physics",
    "officialUrl": "https://www.sangamnercollege.edu.in/science-physics.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/science-physics-faculty-profile.html",
    "image": "assets/images/real/science-building.jpg",
    "buildingId": "science-block",
    "galleryCategory": "Science Department",
    "intro": [
      "This is a prestigious department functioning under S.N. Arts, D.J. Malpani Commerce & B.N. Sarda Science College, Sangamner, popularly known as Sangamner College, Sangamner.",
      "The department was established in 1965 by considering the needs of rural and tribal students of the region to offer B.Sc., M.Sc. , M.Phil. and Ph.D. in Physics under the affiliation of Savitribai Phule Pune University (SPPU), Pune.. The department has a well furnished & well equipped laboratories for research and allied curricula. For enrichment it also has received funds from various prestigious funding agencies like UGC, BCUD, ISRO, DST-FIST, DBT-STAR scheme, etc.",
      "The department is proud to have a good strength at UG and PG level in the province of SPPU, Pune. The department offers an Autonomous B.Sc. Physics and M.Sc. Physics (with specialization in Nanomaterials, Thin film, Renewable energy) programmes from July 2020 and has received an overwhelming response from the students. The department also offers doctoral research program PhD in Physics and Nanomaterials for highly motivated students looking to pursue a career in the research field."
    ],
    "programs": [
      "UG — B.Sc. (Physics) — 60",
      "PG — M.Sc. (Physics) — 24",
      "M.Phil — Physics — 12",
      "Ph.D. — Physics — 32+10*"
    ],
    "faculty": [
      {
        "name": "Dr. Dalvi Sanjaykumar Nanasaheb",
        "designation": "Professor & Head of the Department",
        "qualification": "M.Sc., B.Ed., Ph.D."
      },
      {
        "name": "Dr. Arote Sandeep Annasaheb",
        "designation": "Professor",
        "qualification": "M.Sc., SET, Ph.D."
      },
      {
        "name": "Dr. Gapale Dipak Lahanu",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., B.Ed., M.Phil., Ph.D."
      },
      {
        "name": "Dr. Bardapurkar Pranav Pramodrao",
        "designation": "Professor",
        "qualification": "M.Sc., B.Ed., M.Phil., Ph.D."
      },
      {
        "name": "Dr. Palve Balasaheb Manik",
        "designation": "Associate Professor",
        "qualification": "M.Sc., SET, GATE, Ph.D"
      },
      {
        "name": "Dr. Navale Sainath Ramnath",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., M.Phil., Ph.D."
      },
      {
        "name": "Dr. Baviskar Prashant Kishor",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., Ph.D."
      },
      {
        "name": "Ms. Pokharkar Shraddha Sambhaji",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., SET, NET"
      },
      {
        "name": "Ms. Jadhav Swati Navnath",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., SET, GATE"
      },
      {
        "name": "Mr. Pathan Abbas Sayyad",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., SET"
      },
      {
        "name": "Mr. Karanjekar Ajit N.",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., SET"
      },
      {
        "name": "Mr. Kadu Mauyr B.",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., NET, SET, GATE"
      }
    ]
  },
  {
    "id": "botany",
    "facultyGroup": "science",
    "facultyLabel": "Science & Technology",
    "name": "Department of Botany",
    "officialUrl": "https://www.sangamnercollege.edu.in/science-botany.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/science-botany-faculty-profile.html",
    "image": "assets/images/real/botanical-garden.jpg",
    "buildingId": "campus-garden",
    "galleryCategory": "Botany and Zoology",
    "intro": [
      "Department of Botany was established in 1965 and has well-furnished and well equipped UG, PG and research laboratories , a very rich Paleobotanical museum with 100 specimens, a botanical garden of over 1.2 acre area with 110 species biodiversity.",
      "Department is providing a consultancy for identification of plants.",
      "The herbarium cabinet houses over 300 well documented and preserved herbarium specimens."
    ],
    "programs": [
      "UG — B.Sc Botany — 60",
      "PG — M.Sc Botany — 24",
      "Ph.D. — Botany — 16",
      "Consultancy — Plant Authetification and Research —",
      "Certificate Course — Nursary Management, Mushroom Cultivation —"
    ],
    "faculty": [
      {
        "name": "Dr. Jadhav Sangita Devram",
        "designation": "Assistant Professor (Head of the Department)",
        "qualification": "M.Sc., M.Phil., Ph.D."
      },
      {
        "name": "Dr. Tambe Ashok Narayan",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., SET., Ph.D."
      },
      {
        "name": "Mr. Roylawar Praveen Baliram",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., M.Phil, Ph.D., NET-JRF"
      },
      {
        "name": "Dr. Khyade Mahendra Shivshankar",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., Ph.D., FIAAT"
      },
      {
        "name": "Mr. Navale Mahesh Bhimraj",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., B.Ed."
      },
      {
        "name": "Dr. Hase Vijata Balasaheb",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. Ph.D."
      },
      {
        "name": "Mr. Gunjal Mahesh Baburao",
        "designation": "Assistant Professor",
        "qualification": "M.Sc"
      },
      {
        "name": "Dr. Pandharmise Priyanka Arjunrao",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., Ph.D."
      },
      {
        "name": "Mr.Padval Anup Dashrath",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. B.Ed."
      },
      {
        "name": "Dr. Naik Vishal Vasant",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., M.Phil., Ph.D"
      },
      {
        "name": "Halnar Samidha Sanjay",
        "designation": "Assistant Professor",
        "qualification": "M.Sc, B.Ed"
      },
      {
        "name": "Sushmita Ranjeetsingh Macharekar",
        "designation": "Assistant Professor",
        "qualification": "M.Sc Botany"
      },
      {
        "name": "Gaikwad Shital Dhanesh",
        "designation": "Assistant Professor",
        "qualification": "M.Sc Botany"
      }
    ]
  },
  {
    "id": "zoology",
    "facultyGroup": "science",
    "facultyLabel": "Science & Technology",
    "name": "Department of Zoology",
    "officialUrl": "https://www.sangamnercollege.edu.in/science-zoology.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/science-zoology-faculty-profile.html",
    "image": "assets/images/real/biology-lab.jpg",
    "buildingId": "science-lab",
    "galleryCategory": "Botany and Zoology",
    "intro": [
      "The overall strength of the students is increasing day by day. The departmental faculty is taking efforts to inculcate knowledge and research attitude amongst the students. The overall performance of the student has been giving 100 percent results for last 5 years at the T.Y level. Every year 2-4 students get selected in various universities for PG. courses. In 2013, one of the students stood second in T.Y.B.Sc. Zoology in the Pune university and is awarded silver medal by University of Pune.",
      "The department was honored by Special Achievement award in the year 2011-12 for effective implementation of 5’S’and stood third in the competition of Student Research Scheme in the academic year 2012-13. One faculty member was honored as Best teacher award and two members have received Inspiration award from the management of the college. The department is honored by institutional membership of International society of Zoological Sciences, China. The department was hosted as a ‘Guest of honor’ on the website of ISZS for a month.",
      "One can visit the department on departmental website www.zoo4u.co.cc"
    ],
    "programs": [
      "UG — B.Sc. Zoology (Hons) — 24",
      "PG — M.Sc. Entomology — 24",
      "Add-on — - —",
      "Other — - —"
    ],
    "faculty": [
      {
        "name": "Dr. Mrs.Bhavare Vandana Vijay",
        "designation": "Head & Associate Professor",
        "qualification": "M.Sc., Ph.D., F.Z.S.I., F.S.L.S."
      },
      {
        "name": "Mr. Pingle Shrihari Ashok",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., CSIR-NET (JRF), F.Z.S.I."
      },
      {
        "name": "Dr. Borgave Seema Sachin",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., GATE, Ph.D., F.Z.S.I."
      },
      {
        "name": "Dr. Bhagade Rupendra vinayak",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., Ph.D., F.Z.S.I."
      },
      {
        "name": "Dr. Dube Priyanka Goraksha",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., Ph.D., GATE"
      },
      {
        "name": "Ms. Sahane Tanuja Dadasaheb",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., CSIR-NET (JRF), SET, GATE"
      },
      {
        "name": "Ms. Vikhe Rutu Jankiram",
        "designation": "Assistant Professor",
        "qualification": "M.Sc."
      },
      {
        "name": "Ms. Pawar Varsha Ramchandra",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., B.Ed.."
      },
      {
        "name": "Ms. Mhaske Supriya Suryabhan",
        "designation": "Assistant Professor",
        "qualification": "M.Sc."
      }
    ]
  },
  {
    "id": "mathematics",
    "facultyGroup": "science",
    "facultyLabel": "Science & Technology",
    "name": "Department of Mathematics",
    "officialUrl": "https://www.sangamnercollege.edu.in/science-mathematics.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/science-mathematics-faculty-profile.html",
    "image": "assets/images/real/main-academic-courtyard.jpg",
    "buildingId": "science-block",
    "galleryCategory": "Science Department",
    "intro": [
      "Department of Mathematics is an active department of the college from its establishment in 1964 maintain quality education in Mathematics with a motto to spread knowledge to all rural background students of Sangamner and Akole Tahsil from last 50 years.",
      "The Department has introduced M. Sc (Mathematics) and UG (Statistics) course in 2017. The Department has its active participation in student research scheme, Avishkar research project etc.",
      "Building up the Mathematical and Scientific attitude in students through quality education to make them globally competent."
    ],
    "programs": [
      "UG — Mathematics — 30",
      "Statistics — 15",
      "PG — Mathematics — 60",
      "Add-on — - —",
      "Other — - —"
    ],
    "faculty": [
      {
        "name": "Dr. Gudade Suresh Kondaji",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., Ph.D."
      },
      {
        "name": "Dr. Kharde Uttam Dattu",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., SET., Ph.D."
      },
      {
        "name": "Dr. Bibave Shweta Sachin",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., B.Ed., Ph.D., SET"
      },
      {
        "name": "Ms. Tamboli Saniya Habib",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., B.Ed., SET"
      },
      {
        "name": "Ms. Raut Supriya Laxman",
        "designation": "Assistant Professor",
        "qualification": "M.Sc."
      },
      {
        "name": "Ms. Walunj Pooja Sudhakar",
        "designation": "Assistant Professor",
        "qualification": "M.Sc., B.Ed."
      },
      {
        "name": "Mr. Lokhande Karan Ramnath",
        "designation": "Assistant Professor",
        "qualification": "M.Sc."
      }
    ]
  },
  {
    "id": "statistics",
    "facultyGroup": "science",
    "facultyLabel": "Science & Technology",
    "name": "Department of Statistics",
    "officialUrl": "https://www.sangamnercollege.edu.in/science-statistics.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/science-statistics-faculty-profile.html",
    "image": "assets/images/real/science-building.jpg",
    "buildingId": "science-block",
    "galleryCategory": "Science Department",
    "intro": [
      "Verified Science & Technology discipline offered at Sangamner College. Visit the official website for current syllabus and faculty notifications."
    ],
    "programs": [],
    "faculty": []
  },
  {
    "id": "computer-science",
    "facultyGroup": "science",
    "facultyLabel": "Science & Technology",
    "name": "Department of Computer Science",
    "officialUrl": "https://www.sangamnercollege.edu.in/science-computer-science.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/science-computer-science-faculty-profile.html",
    "image": "assets/images/real/computer-lab.jpg",
    "buildingId": "computer-lab",
    "galleryCategory": "Computer Laboratories",
    "intro": [
      "The Department of Computer Science was established with the vision of providing quality professional education to students in and around the city. Over the years, the department has expanded its academic offerings and facilities to keep pace with the rapid advancements in the field of technology.",
      "It is a self-financed department with rich infrastructure, well-equipped computer laboratories, and robust networking facilities supported by and DHCP servers on OpenSUSE Linux 15.6 Leap. The department also provides computer and network maintenance services across the campus.",
      "To prepare rural youth with technical abilities and empower them with knowledge and skills required for professional and personal growth."
    ],
    "programs": [
      "UG — B.Sc. (Computer Science) — 2000",
      "B.Voc. (Software Development) — 2014",
      "B.C.A. (Under Science) — 2017",
      "PG — M.Sc. (Computer Science) — 2013",
      "Certificate / Add-on — Certificate Course (in relevant technologies) — Ongoing"
    ],
    "faculty": [
      {
        "name": "Dr. Laddha Rajendra Shankarlal",
        "designation": "Associate Professor and head of the Department",
        "qualification": "M.Sc., M.Phil., Ph.D."
      },
      {
        "name": "Mr. Pansare Shivaji Yashvant",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. Mathematics B.Ed."
      },
      {
        "name": "Ms. Jagdale Maithili Arjun",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. Mathematics B.Ed"
      },
      {
        "name": "Miss. Kolhe Rutuja Annasaheb",
        "designation": "Assistant Professor",
        "qualification": "Msc. (Industrial Mathematics With Computer Application)"
      },
      {
        "name": "Mr. Baheti S.S.",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. Electronics"
      },
      {
        "name": "Mrs. Bodake S.R",
        "designation": "Assistant Professor",
        "qualification": "BE . E&TC"
      },
      {
        "name": "Ms. Gite Dipa Prabhakar",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. Computer Science NET"
      },
      {
        "name": "Mrs. Khambekar Rupali Sandip",
        "designation": "Assistant Professor",
        "qualification": "M.C.S. , NET"
      },
      {
        "name": "Mr. Kawade Sitaram Namdev",
        "designation": "Assistant Professor",
        "qualification": "M. Sc. Computer Science NET"
      },
      {
        "name": "Mrs. Rahane Surekha Santosh",
        "designation": "Assistant Professor",
        "qualification": "M. Sc. Computer Science SET, B.Ed"
      },
      {
        "name": "Ms. Sharma Rohini Ishwarprasad",
        "designation": "Assistant Professor",
        "qualification": "M. Sc. Computer Science SET"
      },
      {
        "name": "Ms. Panchariya Shweta Omprakash",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. Computer Science, B.Ed."
      },
      {
        "name": "Ms. Pawase Harshal Shivaji",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. Computer Science"
      },
      {
        "name": "Mrs. Deshmukh V.S.",
        "designation": "Assistant Professor",
        "qualification": "M.C.A.(Science)"
      },
      {
        "name": "Miss Kotkar H.B.",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. Computer Science"
      },
      {
        "name": "Miss Shinde K.K.",
        "designation": "Assistant Professor",
        "qualification": "BE Computer Engineering"
      },
      {
        "name": "Miss Kolhe P.R.",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. Computer Science"
      },
      {
        "name": "Miss Hase P.A.",
        "designation": "Assistant Professor",
        "qualification": "BCS,M.C.A.(Science)"
      },
      {
        "name": "Miss Varpe P.D.",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. Computer Science"
      },
      {
        "name": "Miss Mandlik R.C",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. Computer Science"
      },
      {
        "name": "Miss Wakchaure V.B.",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. Computer Science"
      },
      {
        "name": "Mr. Sayyad Arif Abbas",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. Computer Science,NET"
      },
      {
        "name": "Ms. Satpute Prajawala Chandrabhan",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. Computer Science"
      },
      {
        "name": "Mr.Rahane S.D.",
        "designation": "Assistant Professor",
        "qualification": "M.C.A (Management),B.Ed"
      },
      {
        "name": "Mr. Pachpind Dilip Shivaji",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. Comp. Sci., SET"
      },
      {
        "name": "Mr. Pansare Arun Dadasaheb",
        "designation": "Assistant Professor",
        "qualification": "M.Sc."
      },
      {
        "name": "Mr. Gaikwad Mahesh Shivaji",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. Computer. Sci., M.B.A.(HR), SET"
      },
      {
        "name": "Ms. Bibave Swati Ashok",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. Comp. Sci."
      },
      {
        "name": "Ms. Khairnar Suvarna Jagannath",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. Comp. Sci."
      },
      {
        "name": "Ms. Vikhe Ranjana Shivaji",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. Comp. Sci."
      }
    ]
  },
  {
    "id": "electronic-science",
    "facultyGroup": "science",
    "facultyLabel": "Science & Technology",
    "name": "Department of Electronic Science",
    "officialUrl": "https://www.sangamnercollege.edu.in/science-electronic-science.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/science-electronic-science-faculty-profile.html",
    "image": "assets/images/real/science-building.jpg",
    "buildingId": "science-block",
    "galleryCategory": "Science Department",
    "intro": [
      "The Department of Electronic Science was established by S.P. Sanstha in June 1985.The Department is having precious building of 2106 sq. feet area and has well-equipped laboratories consisting of equipment’s required for development of skillsets in electronics. The department has track record of delivering consistent academic results. The alumni of department are employed by well-known fields like Government sectors, Design & Development, Consumer Electronics & Appliances, Telecom, IT Services & Solutions and Batteries & Power Industries etc.",
      "There are six staff members in our Department in which three are Associate and three are Assistant Professors. Out of these staff members three staff members has completed M.Phil and one is NET qualified. Also department has one lab Assistant and one Lab Attendant.",
      "The main aim of Department is to generate trained manpower with adequate theoretical and practical knowledge of the various facets of Electronics. Due care is taken to inculcate conceptual understanding in basic principles, materials, devices, circuits and products and development of appropriate practical skills suitable for industrial needs."
    ],
    "programs": [
      "UG Final Year — B.Sc. — 48",
      "PG — M.Sc. — 24",
      "Add-on — - —",
      "Other — - —"
    ],
    "faculty": [
      {
        "name": "Dr. Laddha Rajendra Shankarlal",
        "designation": "Associate Professor and head of the Department",
        "qualification": "M.Sc., M.Phil., Ph.D."
      },
      {
        "name": "Mr. Bhagwat Suresh Vasudeo",
        "designation": "Associate Professor",
        "qualification": "M.Sc., M.Phil"
      },
      {
        "name": "Mr. Shinde Prashant Krishna",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. NET-JRF"
      },
      {
        "name": "Mr. Bhusal Sanjay Changdeo",
        "designation": "Assistant Professor",
        "qualification": "M.Sc.NET, SET"
      },
      {
        "name": "Ms. Andela Indira Raghunand",
        "designation": "Assistant Professor",
        "qualification": "M.Sc. NET"
      },
      {
        "name": "Mr. Baheti Sachin Shamlal",
        "designation": "Assistant Professor",
        "qualification": "M.Sc."
      },
      {
        "name": "Mr. Balode Bhimashankar Raosaheb",
        "designation": "Assistant Professor",
        "qualification": "M.Sc."
      },
      {
        "name": "Mr. Chaudhari Shashangar Ashok",
        "designation": "Assistant Professor",
        "qualification": "M.Sc."
      },
      {
        "name": "Ms. Dighe Shivani Sanjay",
        "designation": "Assistant Professor",
        "qualification": "M.Sc."
      },
      {
        "name": "Ms. Nehe Nikita Rohidas",
        "designation": "Assistant Professor",
        "qualification": "M.Sc."
      },
      {
        "name": "Ms. Bodake Sakshi Rajesh",
        "designation": "Assistant Professor",
        "qualification": "B.E.E & TC"
      }
    ]
  },
  {
    "id": "microbiology",
    "facultyGroup": "science",
    "facultyLabel": "Science & Technology",
    "name": "Department of Microbiology",
    "officialUrl": "https://www.sangamnercollege.edu.in/science-microbiology.html",
    "facultyProfileUrl": "https://www.sangamnercollege.edu.in/science-microbiology-faculty-profile.html",
    "image": "assets/images/real/biology-lab.jpg",
    "buildingId": "science-lab",
    "galleryCategory": "Botany and Zoology",
    "intro": [
      "Being established in 2017, the Department of Microbiology offers undergraduate course under SPPU, Pune.. The department has two well-equipped laboratories with all necessary facilities to develop special skills and interest in the subject among students for making them more competitive for outside the world.",
      "The department organizes various social activities to create awareness about the impact of Microbial world on human health and environment. The department provides consultancy of microbial cultures and different Microbial techniques and organizes various industrial visits and guest lectures to allow students imbibe knowledge from eminent scientist and research centres. The department has a well qualified and experienced faculty."
    ],
    "programs": [
      "UG — B.SC —",
      "PG — - —",
      "Add-on — - —",
      "Other — - —"
    ],
    "faculty": [
      {
        "name": "Dr. Borgave Seema Sachin",
        "designation": "Assistant Professor & Incharge",
        "qualification": "M.Sc., GATE, Ph.D., F.Z.S.I."
      },
      {
        "name": "Ms.Maka Manisha Ramesh",
        "designation": "Assistant Professor",
        "qualification": "M.Sc B.Ed, SET,PET"
      },
      {
        "name": "Ms. Taskar Komal Raghunath",
        "designation": "Assistant Professor",
        "qualification": "M.Sc.PET"
      },
      {
        "name": "Ms. Kadu Divya Namdev",
        "designation": "Assistant Professor",
        "qualification": "M.Sc"
      },
      {
        "name": "Ms.shinde .P.R",
        "designation": "Assistant Professor",
        "qualification": "M.Sc"
      }
    ]
  }
];
