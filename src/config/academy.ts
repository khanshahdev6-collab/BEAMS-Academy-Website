export type PageRoute = 'home' | 'classes' | 'teachers' | 'admissions' | 'contact';

export const ACADEMY_CONFIG = {
  name: 'The BEAMS Academy Shahdadkot',
  shortName: 'The BEAMS Academy',
  subtitle: 'Pre-Entrance & Coaching Centre',
  tagline: 'Walk in with your dreams, walk out with your bright future',
  timing: '3:00 PM to 8:00 PM',
  girlsNote: 'Separate classes for girls',
  location: 'AGS School, Near Mian Ghulam Siddique Dargah, Shahdadkot',
  city: 'Shahdadkot',
  // Single source of truth for WhatsApp & Call contact number
  whatsappDisplay: '03343605255',
  whatsappNumber: '923343605255',
  telHref: 'tel:+923343605255',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${ACADEMY_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_MESSAGE =
  'Assalam-o-Alaikum, I would like information about admissions and classes at The BEAMS Academy Shahdadkot.';

export const ACADEMY_IMAGES = {
  heroClassroom: '/src/assets/images/scholarship_prep_session_1798814362573.jpg',
  classroomAngle: '/src/assets/images/hero_classroom_1798814360961.jpg',
  scienceDesk: '/src/assets/images/science_study_desk_1798814361000.jpg',
  libraryHall: '/src/assets/images/library_study_hall_1798814362347.jpg',
  campusExterior: '/src/assets/images/campus_solar_exterior_1798814362084.jpg',
} as const;

export type ClassCategory = 'all' | 'matric-inter' | 'kg-8' | 'crash';

export interface AcademyClass {
  id: string;
  index: string;
  title: string;
  category: Exclude<ClassCategory, 'all'>;
  categoryLabel: string;
  level: string;
  summary: string;
  subjects: string[];
  schedule: string;
  image: string;
  imagePosition?: string;
}

export const ACADEMY_CLASSES: AcademyClass[] = [
  {
    id: 'xi-xii-pre-engineering',
    index: '01',
    title: 'XI–XII Pre-Engineering',
    category: 'matric-inter',
    categoryLabel: 'Intermediate',
    level: 'Classes XI & XII',
    summary:
      'Focused board and concept-building coaching for intermediate engineering students led by subject specialists.',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'English'],
    schedule: '3:00 PM – 8:00 PM · Separate classes for girls',
    image: ACADEMY_IMAGES.scienceDesk,
  },
  {
    id: 'xi-xii-pre-medical',
    index: '02',
    title: 'XI–XII Pre-Medical',
    category: 'matric-inter',
    categoryLabel: 'Intermediate',
    level: 'Classes XI & XII',
    summary:
      'Structured preparation in Biology, Physics, Chemistry, and English to build strong intermediate foundations.',
    subjects: ['Biology', 'Physics', 'Chemistry', 'English'],
    schedule: '3:00 PM – 8:00 PM · Separate classes for girls',
    image: ACADEMY_IMAGES.classroomAngle,
    imagePosition: 'object-left',
  },
  {
    id: 'ix-x-matriculation',
    index: '03',
    title: 'IX–X Matriculation',
    category: 'matric-inter',
    categoryLabel: 'Secondary',
    level: 'Classes IX & X',
    summary:
      'Core subject coaching across Pre-Engineering and Pre-Medical streams to prepare students thoroughly for secondary studies.',
    subjects: ['English', 'Mathematics', 'Physics', 'Chemistry', 'Biology'],
    schedule: '3:00 PM – 8:00 PM · Separate classes for girls',
    image: ACADEMY_IMAGES.libraryHall,
  },
  {
    id: 'kg-8-general-tuition',
    index: '04',
    title: 'KG to Class 8 General Tuition',
    category: 'kg-8',
    categoryLabel: 'Foundation Tuition',
    level: 'KG – Class 8',
    summary:
      'Daily evening guidance strengthening core literacy, numeracy, scientific curiosity, and regional language mastery.',
    subjects: ['English', 'Maths', 'G. Science', 'Sindhi'],
    schedule: '3:00 PM – 8:00 PM · Separate classes for girls',
    image: ACADEMY_IMAGES.campusExterior,
  },
  {
    id: 'crash-courses',
    index: '05',
    title: 'Crash Courses — Jobs & Scholarships',
    category: 'crash',
    categoryLabel: 'Pre-Entrance',
    level: 'Intensive Prep',
    summary:
      'Targeted preparation batches designed for competitive job tests and premier scholarship entrance examinations.',
    subjects: ['IBA Sukkur', 'Cadet College', 'Dr. A Q Khan College'],
    schedule: 'Evening intensive schedule · Enquire on WhatsApp',
    image: ACADEMY_IMAGES.heroClassroom,
  },
];

export interface TeacherProfile {
  id: string;
  name: string;
  subject: string;
  initials: string;
  disciplineArea: string;
  focus: string;
}

export const ACADEMY_TEACHERS: TeacherProfile[] = [
  {
    id: 'gaji-bux-seelro',
    name: 'Sir Gaji Bux Seelro',
    subject: 'English',
    initials: 'GS',
    disciplineArea: 'Language & Comprehension',
    focus: 'Grammar, reading comprehension, academic writing, and entrance English fundamentals.',
  },
  {
    id: 'khawand-bux-bhatti',
    name: 'Sir Khawand Bux Bhatti',
    subject: 'Mathematics',
    initials: 'KB',
    disciplineArea: 'Quantitative Studies',
    focus: 'Structured problem-solving, algebraic foundations, and exam-focused numerical clarity.',
  },
  {
    id: 'sibte-hassan-wadho',
    name: 'Sir Sibte Hassan Wadho',
    subject: 'Physics',
    initials: 'SW',
    disciplineArea: 'Physical Sciences',
    focus: 'Conceptual mechanics, derivations, numerical mastery, and Pre-Engineering/Medical physics.',
  },
  {
    id: 'masroor-ahmed-bhatti',
    name: 'Sir Masroor Ahmed Bhatti',
    subject: 'Chemistry',
    initials: 'MB',
    disciplineArea: 'Chemical Sciences',
    focus: 'Core equations, organic and inorganic concepts, and disciplined board exam revision.',
  },
  {
    id: 'zafar-ali-babar',
    name: 'Sir Zafar Ali Babar',
    subject: 'Mathematics',
    initials: 'ZB',
    disciplineArea: 'Analytical Mathematics',
    focus: 'Analytical reasoning, step-by-step derivations, and scholarship test readiness.',
  },
  {
    id: 'sanaullah-bhatti',
    name: 'Sir Sanaullah Bhatti',
    subject: 'Biology',
    initials: 'SB',
    disciplineArea: 'Life Sciences',
    focus: 'Clear diagrams, human physiology, botany, and focused Pre-Medical preparation.',
  },
];

export interface FacilityItem {
  id: string;
  index: string;
  title: string;
  description: string;
  iconKey: 'ac' | 'water' | 'solar' | 'cctv' | 'waiting';
}

export const ACADEMY_FACILITIES: FacilityItem[] = [
  {
    id: 'ac-classrooms',
    index: '01',
    title: 'AC Classrooms',
    description: 'Air-conditioned study rooms kept comfortable for focused afternoon and evening sessions.',
    iconKey: 'ac',
  },
  {
    id: 'cold-water',
    index: '02',
    title: 'Clean Cold Drinking Water',
    description: 'Hygienic, chilled drinking water available on campus for all students throughout class hours.',
    iconKey: 'water',
  },
  {
    id: 'solar-system',
    index: '03',
    title: 'Solar System — No Load-Shedding',
    description: 'Uninterrupted power backup on solar energy so lighting, cooling, and classes never stop.',
    iconKey: 'solar',
  },
  {
    id: 'cctv-security',
    index: '04',
    title: 'CCTV Security',
    description: 'Continuous campus camera monitoring for a disciplined, safe, and reassuring learning environment.',
    iconKey: 'cctv',
  },
  {
    id: 'female-waiting-area',
    index: '05',
    title: 'Separate Waiting Area for Female Students',
    description: 'A dedicated, private waiting space alongside separate classes for girls.',
    iconKey: 'waiting',
  },
];

export const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Send Enquiry on WhatsApp',
    description: 'Share the student name, target class or crash course, and parent phone number via our admission form or WhatsApp.',
  },
  {
    step: '02',
    title: 'Program & Batch Guidance',
    description: 'Our academy desk confirms the right track—IX–XII, KG–8 tuition, or scholarship crash course—and girls/boys batch timing.',
  },
  {
    step: '03',
    title: 'Visit the Campus',
    description: 'Meet us at AGS School, Near Mian Ghulam Siddique Dargah, Shahdadkot between 3:00 PM and 8:00 PM to view the classrooms.',
  },
  {
    step: '04',
    title: 'Begin Evening Classes',
    description: 'Complete registration at the front desk and join subject specialists inside our solar-powered, air-conditioned campus.',
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: 'What are the daily class timings?',
    answer:
      'Classes run daily from 3:00 PM to 8:00 PM, providing a structured evening schedule right after regular school and college hours.',
  },
  {
    question: 'Are there separate classes for girls?',
    answer:
      'Yes. The BEAMS Academy Shahdadkot offers separate classes for girls along with a dedicated separate waiting area for female students.',
  },
  {
    question: 'Which classes and crash courses are offered?',
    answer:
      'We offer IX–XII Pre-Engineering & Pre-Medical, KG to Class 8 general tuition (English, Maths, G. Science, Sindhi), and crash courses for jobs and scholarships including IBA Sukkur, Cadet College, and Dr. A Q Khan College.',
  },
  {
    question: 'Where is The BEAMS Academy located?',
    answer:
      'We are located at AGS School, Near Mian Ghulam Siddique Dargah, Shahdadkot.',
  },
  {
    question: 'What happens during electricity load-shedding?',
    answer:
      'The campus runs on a dedicated solar power system with no load-shedding interruptions, keeping AC classrooms and lights running smoothly.',
  },
  {
    question: 'How do I ask about admission details and fee structure?',
    answer:
      'Please send an admission enquiry through the form on this website or message us directly on WhatsApp at 03343605255 for current schedule and admission guidance.',
  },
] as const;

export const MARQUEE_ITEMS = [
  'The BEAMS Academy Shahdadkot',
  'Pre-Entrance & Coaching Centre',
  'IX–XII Pre-Engineering & Pre-Medical',
  'KG to Class 8 General Tuition',
  'IBA Sukkur · Cadet College · Dr. A Q Khan College',
  'Timing: 3:00 PM to 8:00 PM',
  'Separate Classes for Girls',
  'AC Classrooms · Solar System · CCTV Security',
] as const;
