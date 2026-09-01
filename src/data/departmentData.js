/**
 * Department Information Data Layer (Phase 1)
 *
 * Strictly follows Content Integrity Rules:
 * - Real confirmed institutional info only.
 * - Missing statistics and dynamic data use `null` so components display clean intentional empty states ('—').
 * - Ready for backend/API integration in future phases.
 */

export const departmentInfo = {
  institution: "Bapuji Institute of Engineering and Technology",
  institutionShort: "BIET",
  department: "Department of Computer Science and Engineering",
  departmentShort: "CSE",
  location: "Davanagere, Karnataka",
  logoUrl: "/assets/biet_logo.png",
  heroDescription: "Building strong foundations in computer science through quality education, innovation, research and industry-oriented learning.",
  aboutDescription: "The Department of Computer Science and Engineering at Bapuji Institute of Engineering and Technology, Davanagere, is committed to imparting high-quality technical education, fostering research, and nurturing industry-ready engineering professionals."
};

export const hodInfo = {
  name: "Dr. Nirmala C. R.",
  designation: "Professor & Head of the Department",
  department: "Department of Computer Science and Engineering",
  institution: "Bapuji Institute of Engineering and Technology, Davanagere",
  image: null, // Real photograph container
  message: "Welcome to the Department of Computer Science and Engineering at BIET, Davanagere. Our department is dedicated to fostering academic excellence, practical innovation, and ethical values in our students."
};

export const departmentVision = "To be a centre-of-excellence by imbibing state-of-the-art technology in the field of Computer Science and Engineering, thereby enabling students to excel professionally and be ethical.";

export const departmentMission = [
  "Adapting best teaching and learning techniques that cultivates Questioning and Reasoning culture among the students.",
  "Creating collaborative learning environment that ignites the critical thinking in students and leading to the innovation.",
  "Establishing Industry Institute relationship to bridge the skill gap and make them industry ready and relevant.",
  "Mentoring students to be socially responsible by inculcating ethical and moral values."
];

export const navigationLinks = [
  { id: "home", label: "Home", href: "#home" },
  { 
    id: "about", 
    label: "About", 
    href: "#about",
    children: [
      { id: "about-dept", label: "Overview & Heritage", href: "#about" },
      { id: "about-hod", label: "Head of Department (HOD)", href: "#about" },
      { id: "about-vm", label: "Vision & Mission", href: "#about" }
    ]
  },
  { 
    id: "academics", 
    label: "Academics", 
    href: "#explore",
    children: [
      { id: "acad-programs", label: "Academic Programs", href: "#stats" },
      { id: "acad-courses", label: "Courses & Curriculum", href: "#explore" },
      { id: "acad-timetable", label: "Timetable & Calendar", href: "#explore" }
    ]
  },
  { id: "faculty", label: "Faculty", href: "#explore" },
  { id: "students", label: "Students", href: "#explore" },
  { id: "placements", label: "Placements", href: "#explore" },
  { id: "activities", label: "Activities", href: "#activities" }
];

export const departmentStats = [
  {
    id: "students",
    label: "Students",
    value: null, // Displays '—' until real data is connected
    icon: "GraduationCap",
    caption: "Enrolled Students"
  },
  {
    id: "faculty",
    label: "Faculty",
    value: null, // Displays '—' until real data is connected
    icon: "Users",
    caption: "Faculty Members"
  },
  {
    id: "placement",
    label: "Placement",
    value: null, // Displays '—' until real data is connected
    icon: "Briefcase",
    caption: "Placement Record"
  },
  {
    id: "programs",
    label: "Academic Programs",
    value: null, // Displays '—' until real data is connected
    icon: "BookOpen",
    caption: "Programs Offered"
  }
];

export const exploreModules = [
  {
    id: "academics",
    title: "Academics",
    description: "Courses, timetable and academic information.",
    icon: "BookOpen",
    href: "#academics"
  },
  {
    id: "faculty",
    title: "Faculty",
    description: "Meet our faculty members.",
    icon: "Users",
    href: "#faculty"
  },
  {
    id: "students",
    title: "Students",
    description: "Student information and statistics.",
    icon: "GraduationCap",
    href: "#students"
  },
  {
    id: "placements",
    title: "Placements",
    description: "Placement and internship information.",
    icon: "Briefcase",
    href: "#placements"
  },
  {
    id: "activities",
    title: "Activities",
    description: "Workshops, seminars and technical events.",
    icon: "Calendar",
    href: "#activities"
  },
  {
    id: "achievements",
    title: "Achievements",
    description: "Student and faculty achievements.",
    icon: "Award",
    href: "#achievements"
  }
];

export const latestActivities = [
  {
    id: "activity-1",
    title: "Technical Workshop",
    date: null, // Real date to be added
    description: null, // Real description to be added
    image: null // Real image to be added
  },
  {
    id: "activity-2",
    title: "Guest Lecture",
    date: null,
    description: null,
    image: null
  },
  {
    id: "activity-3",
    title: "Technical Event",
    date: null,
    description: null,
    image: null
  }
];
