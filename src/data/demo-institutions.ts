import {
  Institution,
  Course,
  FacultyMember,
  Facility,
  Notice,
  GalleryImage,
  Enquiry,
  Application,
  AuditLog,
} from "@/types/tenant";

export const DEMO_INSTITUTIONS: Institution[] = [
  {
    id: "inst-nbna-001",
    slug: "north-bengal-nursing",
    name: "North Bengal Nursing Academy",
    shortName: "NBNA",
    templateType: "nursing",
    tagline: "Compassionate Clinical Education & Healthcare Leadership",
    description:
      "A fictional demonstration nursing institute in Siliguri, North Bengal, showcasing structured clinical training, modern nursing laboratories, and digital admissions.",
    isDemo: true,
    demoLabel: "DEMO INSTITUTION — FICTIONAL CONTENT FOR PRODUCT PREVIEW",
    establishedYear: 2018,
    location: "Siliguri, West Bengal",
    address: "Matigara Knowledge Corridor, Siliguri, Darjeeling, West Bengal 734010",
    phone: "+91 353 240 0190",
    email: "admissions@nbna-demo.campusconnect.in",
    officeHours: "Monday – Saturday, 9:30 AM – 4:30 PM",
    logoText: "NB",
    heroImage:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80",
    heroHeadline: "Preparing Skilled, Compassionate Nursing Professionals",
    heroSubheadline:
      "Structured clinical rotations, dedicated simulation laboratories, and attentive faculty mentorship in the heart of North Bengal.",
    announcementBar:
      "Admissions Open for 2026–27 Academic Session — GNM & B.Sc Nursing Programmes (Demo Preview)",
    principalName: "Prof. Ananya Chatterjee",
    principalTitle: "Principal, North Bengal Nursing Academy (Demo)",
    principalMessage:
      "Nursing education demands both scientific rigor and deep human empathy. Our curriculum integrates foundational medical sciences with supervised clinical practice so students graduate ready to serve communities with confidence and integrity.",
    mission:
      "To deliver ethical, evidence-based nursing education that strengthens healthcare delivery across North Bengal and beyond.",
    vision:
      "To be a trusted centre for clinical nursing excellence, community health outreach, and lifelong professional learning.",
    theme: {
      primaryColor: "#164B3B",
      secondaryColor: "#F7F5EF",
      accentColor: "#C4A56A",
      textColor: "#202722",
    },
    highlights: [
      {
        title: "Clinical Simulation Labs",
        description:
          "Dedicated foundations of nursing, anatomy, and maternal-child health skill laboratories.",
        icon: "Stethoscope",
      },
      {
        title: "Supervised Hospital Rotations",
        description:
          "Structured clinical postings designed to build bedside confidence and patient-care ethics.",
        icon: "HeartPulse",
      },
      {
        title: "Residential Hostel & Library",
        description:
          "Safe, supervised campus accommodation with a quiet medical reference library.",
        icon: "BookOpen",
      },
      {
        title: "Transparent Digital Admissions",
        description:
          "Apply online, upload documents securely, and track your application status in real time.",
        icon: "ShieldCheck",
      },
    ],
    faqs: [
      {
        question: "How do I apply for GNM or B.Sc Nursing?",
        answer:
          "Click 'Apply for Admission' to complete the 6-step online application form, upload your academic documents, and receive an instant application reference number.",
      },
      {
        question: "Is hostel accommodation available for outstation students?",
        answer:
          "Yes, supervised residential hostel facilities are available on campus for students enrolled in full-time nursing programmes.",
      },
      {
        question: "Can I track my application after submission?",
        answer:
          "Yes. Use the 'Track Application' page with your unique reference number to view your current review status.",
      },
    ],
  },
  {
    id: "inst-dtec-002",
    slug: "dooars-teacher-education",
    name: "Dooars Teacher Education College",
    shortName: "DTEC",
    templateType: "teacher_training",
    tagline: "Shaping Reflective Educators for Tomorrow's Classrooms",
    description:
      "A fictional demonstration B.Ed. and D.El.Ed. teacher training college in Jalpaiguri, North Bengal, built to showcase academic departments and practice teaching.",
    isDemo: true,
    demoLabel: "DEMO INSTITUTION — FICTIONAL CONTENT FOR PRODUCT PREVIEW",
    establishedYear: 2015,
    location: "Jalpaiguri, West Bengal",
    address: "Station Road, Jalpaiguri, West Bengal 735101",
    phone: "+91 3561 230 412",
    email: "office@dtec-demo.campusconnect.in",
    officeHours: "Monday – Saturday, 10:00 AM – 4:00 PM",
    logoText: "DT",
    heroImage:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80",
    heroHeadline: "Cultivating Thoughtful Educators & Pedagogical Leaders",
    heroSubheadline:
      "Comprehensive B.Ed. and D.El.Ed. programmes combining educational theory, micro-teaching labs, and supervised school internships.",
    announcementBar:
      "B.Ed. & D.El.Ed. 2026–28 Admission Enquiries Now Open — Submit Online (Demo Preview)",
    principalName: "Dr. Subhashis Roy",
    principalTitle: "Principal, Dooars Teacher Education College (Demo)",
    principalMessage:
      "Great schools begin with well-prepared teachers. At Dooars Teacher Education College, we emphasise lesson design, inclusive classroom practices, and continuous reflection.",
    mission:
      "To prepare competent, compassionate, and socially responsible teachers for primary and secondary schools.",
    vision:
      "To foster an academic culture rooted in pedagogical innovation, equity, and lifelong learning.",
    theme: {
      primaryColor: "#1B365D",
      secondaryColor: "#F7F5EF",
      accentColor: "#C4A56A",
      textColor: "#1E242B",
    },
    highlights: [
      {
        title: "Micro-Teaching Studios",
        description:
          "Structured peer-feedback sessions to refine classroom delivery and lesson planning.",
        icon: "Presentation",
      },
      {
        title: "School Internship Network",
        description:
          "Guided practice teaching in partner schools across the Dooars region.",
        icon: "GraduationCap",
      },
      {
        title: "Curriculum & ICT Lab",
        description:
          "Hands-on training in digital teaching aids, educational psychology, and assessment.",
        icon: "Laptop",
      },
      {
        title: "Streamlined Enrolment",
        description:
          "Submit enquiries and track admission applications online without paperwork delays.",
        icon: "FileCheck",
      },
    ],
    faqs: [
      {
        question: "What are the eligibility criteria for B.Ed.?",
        answer:
          "Candidates must hold a recognised Bachelor's or Master's degree with the minimum qualifying percentage as per applicable admission norms.",
      },
      {
        question: "Does the programme include school teaching practice?",
        answer:
          "Yes, both B.Ed. and D.El.Ed. include structured school internships and supervised classroom observation.",
      },
    ],
  },
  {
    id: "inst-hpc-003",
    slug: "himalayan-professional",
    name: "Himalayan Professional College",
    shortName: "HPC",
    templateType: "general",
    tagline: "Multidisciplinary Undergraduate & Vocational Excellence",
    description:
      "A fictional demonstration private degree and vocational college in Darjeeling foothills, showcasing departments, campus life, and digital admissions.",
    isDemo: true,
    demoLabel: "DEMO INSTITUTION — FICTIONAL CONTENT FOR PRODUCT PREVIEW",
    establishedYear: 2012,
    location: "Kurseong, West Bengal",
    address: "Hill Cart Road, Kurseong, Darjeeling, West Bengal 734203",
    phone: "+91 354 233 0890",
    email: "admissions@hpc-demo.campusconnect.in",
    officeHours: "Monday – Friday, 9:30 AM – 4:30 PM",
    logoText: "HP",
    heroImage:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80",
    heroHeadline: "Modern Undergraduate & Career-Focused Education",
    heroSubheadline:
      "Empowering students across Commerce, Computer Applications, and Hospitality with strong academic foundations and practical skills.",
    announcementBar:
      "Undergraduate & Vocational Admissions 2026–27 — Online Applications Open (Demo Preview)",
    principalName: "Dr. Meenakshi Tamang",
    principalTitle: "Principal, Himalayan Professional College (Demo)",
    principalMessage:
      "Our focus is on nurturing analytical thinking, communication skills, and ethical leadership so every student is prepared for higher studies or meaningful careers.",
    mission:
      "To provide accessible, high-standard undergraduate and vocational education in a supportive campus environment.",
    vision:
      "To be a regional benchmark for student-centred learning, academic integrity, and community engagement.",
    theme: {
      primaryColor: "#6B1D2F",
      secondaryColor: "#FAF8F5",
      accentColor: "#C4A56A",
      textColor: "#231F20",
    },
    highlights: [
      {
        title: "Multidisciplinary Departments",
        description:
          "Focused undergraduate programmes in Management, Computing, and Hospitality.",
        icon: "Building2",
      },
      {
        title: "Modern Computing Centres",
        description:
          "High-speed networked computer labs for software, data, and accounting coursework.",
        icon: "Monitor",
      },
      {
        title: "Vibrant Campus Life",
        description:
          "Academic seminars, cultural clubs, and student mentorship programmes year-round.",
        icon: "Users",
      },
      {
        title: "Digital Student Services",
        description:
          "Online enquiries, paperless applications, and instant application status tracking.",
        icon: "Sparkles",
      },
    ],
    faqs: [
      {
        question: "Which undergraduate programmes are offered?",
        answer:
          "We offer fictional demo programmes in BBA, BCA, and B.Sc. Hospitality & Tourism Management.",
      },
      {
        question: "How can I contact the admission desk?",
        answer:
          "You can submit an online enquiry on any course page or reach our office during working hours.",
      },
    ],
  },
];

export const DEMO_COURSES: Course[] = [
  // Nursing
  {
    id: "crs-nbna-gnm",
    institutionId: "inst-nbna-001",
    slug: "gnm-nursing",
    name: "General Nursing and Midwifery (GNM)",
    category: "Diploma Programme",
    duration: "3 Years (including internship)",
    eligibility: "10+2 in any stream with minimum 40% aggregate marks (Demo)",
    intakeCapacity: 60,
    admissionStatus: "Open",
    description:
      "A comprehensive three-year diploma programme focused on foundational nursing care, community health, midwifery, and supervised hospital practice.",
    curriculumHighlights: [
      "Anatomy, Physiology & Microbiology",
      "Foundations of Nursing & First Aid",
      "Medical-Surgical & Paediatric Nursing",
      "Midwifery & Community Health Nursing",
    ],
    careerProspects: [
      "Staff Nurse in Hospitals & Clinics",
      "Community Health Worker",
      "Maternal & Child Care Coordinator",
    ],
    featured: true,
  },
  {
    id: "crs-nbna-bsc",
    institutionId: "inst-nbna-001",
    slug: "bsc-nursing",
    name: "B.Sc. Nursing",
    category: "Undergraduate Degree",
    duration: "4 Years (8 Semesters)",
    eligibility: "10+2 with Physics, Chemistry, Biology & English (Demo)",
    intakeCapacity: 50,
    admissionStatus: "Open",
    description:
      "A four-year undergraduate degree preparing registered nurses for clinical leadership, critical care, nursing education, and public health.",
    curriculumHighlights: [
      "Biochemistry, Nutrition & Nursing Foundations",
      "Pharmacology, Pathology & Genetics",
      "Obstetric, Gynaecological & Mental Health Nursing",
      "Nursing Research & Management",
    ],
    careerProspects: [
      "Registered Clinical Nurse",
      "Nursing Educator / Clinical Instructor",
      "Public Health & Hospital Administration",
    ],
    featured: true,
  },
  // Teacher Training
  {
    id: "crs-dtec-bed",
    institutionId: "inst-dtec-002",
    slug: "bachelor-of-education-bed",
    name: "Bachelor of Education (B.Ed.)",
    category: "Teacher Education",
    duration: "2 Years (4 Semesters)",
    eligibility: "Graduate or Postgraduate with minimum 50% marks (Demo)",
    intakeCapacity: 100,
    admissionStatus: "Open",
    description:
      "A two-year professional degree preparing secondary and senior secondary school teachers with strong pedagogical and subject-teaching skills.",
    curriculumHighlights: [
      "Childhood & Growing Up",
      "Learning, Teaching & Assessment",
      "Pedagogy of School Subjects",
      "16-Week Supervised School Internship",
    ],
    careerProspects: [
      "Secondary & Higher Secondary School Teacher",
      "Curriculum Designer",
      "Academic Coordinator",
    ],
    featured: true,
  },
  {
    id: "crs-dtec-deled",
    institutionId: "inst-dtec-002",
    slug: "diploma-in-elementary-education-deled",
    name: "Diploma in Elementary Education (D.El.Ed.)",
    category: "Elementary Teacher Education",
    duration: "2 Years",
    eligibility: "10+2 with minimum 50% aggregate marks (Demo)",
    intakeCapacity: 50,
    admissionStatus: "Closing Soon",
    description:
      "A two-year diploma focused on foundational literacy, numeracy, child-centred pedagogy, and primary classroom management.",
    curriculumHighlights: [
      "Child Development & Elementary Pedagogy",
      "Language & Mathematics Education",
      "Inclusive Classroom Practices",
      "Primary School Practice Teaching",
    ],
    careerProspects: [
      "Primary School Teacher",
      "Early Childhood Educator",
      "Foundational Learning Specialist",
    ],
    featured: true,
  },
  // General College
  {
    id: "crs-hpc-bba",
    institutionId: "inst-hpc-003",
    slug: "bachelor-of-business-administration-bba",
    name: "Bachelor of Business Administration (BBA)",
    category: "Management",
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 in any stream from a recognised board (Demo)",
    intakeCapacity: 60,
    admissionStatus: "Open",
    description:
      "An undergraduate management programme building core competencies in finance, marketing, human resources, and entrepreneurship.",
    curriculumHighlights: [
      "Principles of Management & Economics",
      "Financial Accounting & Business Law",
      "Marketing Strategy & Consumer Behaviour",
      "Industry Project & Seminar",
    ],
    careerProspects: [
      "Management Trainee",
      "Business Operations Executive",
      "Entrepreneurship & Higher Studies (MBA)",
    ],
    featured: true,
  },
  {
    id: "crs-hpc-bca",
    institutionId: "inst-hpc-003",
    slug: "bachelor-of-computer-applications-bca",
    name: "Bachelor of Computer Applications (BCA)",
    category: "Computing & IT",
    duration: "3 Years (6 Semesters)",
    eligibility: "10+2 with Mathematics / Computer Science (Demo)",
    intakeCapacity: 60,
    admissionStatus: "Open",
    description:
      "A practical computing degree covering software development, database systems, web technologies, and modern cloud fundamentals.",
    curriculumHighlights: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Full-Stack Web Development",
      "Software Engineering & Capstone Project",
    ],
    careerProspects: [
      "Software Developer",
      "Web & Application Engineer",
      "Database & Systems Analyst",
    ],
    featured: true,
  },
];

export const DEMO_FACULTY: FacultyMember[] = [
  {
    id: "fac-1",
    institutionId: "inst-nbna-001",
    name: "Prof. Ananya Chatterjee",
    designation: "Principal & Professor",
    department: "Medical-Surgical Nursing",
    qualifications: "M.Sc. Nursing, Ph.D. (Nursing) — Demo",
    experience: "18 Years",
    imageUrl:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "fac-2",
    institutionId: "inst-nbna-001",
    name: "Mrs. Rituparna Sen",
    designation: "Associate Professor",
    department: "Obstetric & Gynaecological Nursing",
    qualifications: "M.Sc. Nursing — Demo",
    experience: "11 Years",
    imageUrl:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "fac-3",
    institutionId: "inst-dtec-002",
    name: "Dr. Subhashis Roy",
    designation: "Principal",
    department: "Educational Psychology",
    qualifications: "M.A., M.Ed., Ph.D. (Education) — Demo",
    experience: "20 Years",
    imageUrl:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "fac-4",
    institutionId: "inst-dtec-002",
    name: "Ms. Debjani Mukherjee",
    designation: "Assistant Professor",
    department: "Pedagogy of Languages",
    qualifications: "M.A. (English), M.Ed. — Demo",
    experience: "9 Years",
    imageUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "fac-5",
    institutionId: "inst-hpc-003",
    name: "Dr. Meenakshi Tamang",
    designation: "Principal",
    department: "Commerce & Management",
    qualifications: "M.Com., Ph.D. — Demo",
    experience: "16 Years",
    imageUrl:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "fac-6",
    institutionId: "inst-hpc-003",
    name: "Mr. Arindam Paul",
    designation: "Assistant Professor",
    department: "Computer Applications",
    qualifications: "MCA, M.Tech. (CS) — Demo",
    experience: "10 Years",
    imageUrl:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
  },
];

export const DEMO_FACILITIES: Facility[] = [
  {
    id: "facil-1",
    institutionId: "inst-nbna-001",
    name: "Nursing Foundations & Simulation Lab",
    category: "Laboratories",
    description:
      "Equipped with anatomical models, patient-care mannequins, and clinical procedure stations.",
    imageUrl:
      "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=800&q=80",
    approved: true,
  },
  {
    id: "facil-2",
    institutionId: "inst-nbna-001",
    name: "Medical Reference Library",
    category: "Library",
    description:
      "Quiet reading room with nursing textbooks, clinical journals, and digital study terminals.",
    imageUrl:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
    approved: true,
  },
  {
    id: "facil-3",
    institutionId: "inst-nbna-001",
    name: "Residential Student Hostel",
    category: "Hostel",
    description:
      "Safe, supervised accommodation with dining hall, study rooms, and 24/7 security.",
    imageUrl:
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80",
    approved: true,
  },
  {
    id: "facil-4",
    institutionId: "inst-dtec-002",
    name: "Micro-Teaching & ICT Lab",
    category: "Laboratories",
    description:
      "Audio-visual recording and smart-board classroom for practice lesson delivery.",
    imageUrl:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
    approved: true,
  },
  {
    id: "facil-5",
    institutionId: "inst-dtec-002",
    name: "Education & Pedagogy Library",
    category: "Library",
    description:
      "Extensive collection of curriculum guides, educational psychology texts, and reference works.",
    imageUrl:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80",
    approved: true,
  },
  {
    id: "facil-6",
    institutionId: "inst-hpc-003",
    name: "Computing & Software Centre",
    category: "Laboratories",
    description:
      "Modern workstations with high-speed internet for programming and business analytics.",
    imageUrl:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    approved: true,
  },
  {
    id: "facil-7",
    institutionId: "inst-hpc-003",
    name: "Hillside Seminar & Auditorium",
    category: "Campus",
    description:
      "300-seat auditorium for academic conferences, guest lectures, and cultural events.",
    imageUrl:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800&q=80",
    approved: true,
  },
];

export const DEMO_NOTICES: Notice[] = [
  {
    id: "not-1",
    institutionId: "inst-nbna-001",
    title: "Admission Notification: GNM & B.Sc. Nursing 2026–27 Session (Demo)",
    category: "Admission",
    publishedAt: "2026-12-01",
    summary:
      "Online applications are now open for the upcoming academic session. Applicants are advised to keep scanned copies of 10+2 marksheets ready.",
    isPinned: true,
  },
  {
    id: "not-2",
    institutionId: "inst-nbna-001",
    title: "Clinical Orientation Schedule for First-Year Students (Demo)",
    category: "Academic",
    publishedAt: "2026-11-20",
    summary:
      "Mandatory clinical orientation and laboratory safety briefing will be held in the main auditorium.",
  },
  {
    id: "not-3",
    institutionId: "inst-dtec-002",
    title: "B.Ed. & D.El.Ed. Admission Enquiry & Document Verification Dates (Demo)",
    category: "Admission",
    publishedAt: "2026-12-05",
    summary:
      "Prospective candidates may submit online applications and track verification status through the portal.",
    isPinned: true,
  },
  {
    id: "not-4",
    institutionId: "inst-hpc-003",
    title: "Undergraduate Semester Examination Form Fill-up Notice (Demo)",
    category: "Examination",
    publishedAt: "2026-12-03",
    summary:
      "Students are requested to verify their subject registrations at the academic office.",
    isPinned: true,
  },
];

export const DEMO_GALLERY: GalleryImage[] = [
  {
    id: "gal-1",
    institutionId: "inst-nbna-001",
    title: "Clinical Skill Demonstration",
    category: "Laboratories",
    imageUrl:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "gal-2",
    institutionId: "inst-nbna-001",
    title: "Campus Library Reading Hall",
    category: "Campus",
    imageUrl:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "gal-3",
    institutionId: "inst-dtec-002",
    title: "Interactive Classroom Session",
    category: "Academics",
    imageUrl:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "gal-4",
    institutionId: "inst-hpc-003",
    title: "Computer Science Laboratory",
    category: "Laboratories",
    imageUrl:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
  },
];

export const DEMO_ENQUIRIES: Enquiry[] = [
  {
    id: "enq-101",
    institutionId: "inst-nbna-001",
    studentName: "Riya Das (Demo)",
    phone: "+91 98000 11223",
    email: "riya.demo@example.com",
    courseId: "crs-nbna-gnm",
    courseName: "General Nursing and Midwifery (GNM)",
    message: "Would like to know hostel fee structure and document requirements.",
    consent: true,
    status: "New",
    createdAt: "2026-12-10T09:30:00Z",
  },
  {
    id: "enq-102",
    institutionId: "inst-nbna-001",
    studentName: "Suman Roy (Demo)",
    phone: "+91 98000 44556",
    email: "suman.demo@example.com",
    courseId: "crs-nbna-bsc",
    courseName: "B.Sc. Nursing",
    message: "Interested in 2026–27 B.Sc. Nursing admission.",
    consent: true,
    status: "Contacted",
    assignedTo: "Admission Desk",
    internalNotes: "Called and shared eligibility checklist.",
    createdAt: "2026-12-08T14:15:00Z",
  },
  {
    id: "enq-103",
    institutionId: "inst-dtec-002",
    studentName: "Anirban Ghosh (Demo)",
    phone: "+91 98000 77889",
    email: "anirban.demo@example.com",
    courseId: "crs-dtec-bed",
    courseName: "Bachelor of Education (B.Ed.)",
    message: "Query regarding B.Ed. subject combinations.",
    consent: true,
    status: "Follow-up Required",
    followUpDate: "2026-12-15",
    createdAt: "2026-12-09T11:00:00Z",
  },
];

export const DEMO_APPLICATIONS: Application[] = [
  {
    id: "app-201",
    institutionId: "inst-nbna-001",
    referenceNumber: "NBNA-2026-482910",
    fullName: "Priya Sharma (Demo)",
    dateOfBirth: "2006-05-14",
    gender: "Female",
    mobile: "+91 98000 22334",
    email: "priya.demo@example.com",
    address: "Pradhan Nagar, Siliguri, West Bengal",
    previousQualification: "Higher Secondary (10+2)",
    boardOrUniversity: "WBCHSE",
    passingYear: "2025",
    marksPercentage: "78.5%",
    courseId: "crs-nbna-bsc",
    courseName: "B.Sc. Nursing",
    preferredSession: "2026–27",
    admissionCategory: "General",
    status: "Under Review",
    documents: [
      { name: "passport_photo.jpg", type: "Photograph", uploadedAt: "2026-12-09" },
      { name: "hs_marksheet.pdf", type: "Academic Certificate", uploadedAt: "2026-12-09" },
    ],
    internalNotes: "Marksheet verified; awaiting final merit list.",
    submittedAt: "2026-12-09T10:20:00Z",
    updatedAt: "2026-12-11T15:00:00Z",
  },
  {
    id: "app-202",
    institutionId: "inst-dtec-002",
    referenceNumber: "DTEC-2026-319044",
    fullName: "Subhankar Barman (Demo)",
    dateOfBirth: "2001-08-22",
    gender: "Male",
    mobile: "+91 98000 55667",
    email: "subhankar.demo@example.com",
    address: "Jalpaiguri Town, West Bengal",
    previousQualification: "B.A. Honours",
    boardOrUniversity: "University of North Bengal",
    passingYear: "2024",
    marksPercentage: "64.0%",
    courseId: "crs-dtec-bed",
    courseName: "Bachelor of Education (B.Ed.)",
    preferredSession: "2026–28",
    admissionCategory: "General",
    status: "Approved",
    documents: [
      { name: "photo.jpg", type: "Photograph", uploadedAt: "2026-12-06" },
      { name: "graduation_marksheet.pdf", type: "Academic Certificate", uploadedAt: "2026-12-06" },
    ],
    submittedAt: "2026-12-06T12:10:00Z",
    updatedAt: "2026-12-10T11:30:00Z",
  },
  {
    id: "app-203",
    institutionId: "inst-hpc-003",
    referenceNumber: "HPC-2026-774120",
    fullName: "Tenzing Sherpa (Demo)",
    dateOfBirth: "2007-02-11",
    gender: "Male",
    mobile: "+91 98000 88990",
    email: "tenzing.demo@example.com",
    address: "Kurseong, Darjeeling, West Bengal",
    previousQualification: "Higher Secondary (10+2)",
    boardOrUniversity: "ISC",
    passingYear: "2026",
    marksPercentage: "82.0%",
    courseId: "crs-hpc-bca",
    courseName: "Bachelor of Computer Applications (BCA)",
    preferredSession: "2026–27",
    admissionCategory: "General",
    status: "Submitted",
    documents: [
      { name: "photo.jpg", type: "Photograph", uploadedAt: "2026-12-11" },
    ],
    submittedAt: "2026-12-11T16:40:00Z",
    updatedAt: "2026-12-11T16:40:00Z",
  },
];

export const DEMO_AUDIT_LOGS: AuditLog[] = [
  {
    id: "aud-1",
    institutionId: "inst-nbna-001",
    actorName: "Admission Officer (Demo)",
    actorRole: "admission_staff",
    action: "STATUS_UPDATE",
    entityType: "application",
    entityId: "NBNA-2026-482910",
    details: "Updated status from Submitted to Under Review",
    createdAt: "2026-12-11T15:00:00Z",
  },
  {
    id: "aud-2",
    institutionId: "inst-dtec-002",
    actorName: "Institution Admin (Demo)",
    actorRole: "institution_admin",
    action: "STATUS_UPDATE",
    entityType: "application",
    entityId: "DTEC-2026-319044",
    details: "Updated status from Shortlisted to Approved",
    createdAt: "2026-12-10T11:30:00Z",
  },
];
