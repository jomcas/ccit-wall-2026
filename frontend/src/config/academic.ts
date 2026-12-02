import type { FacultyDepartment, StudentCourse, User } from '../types';

export interface CourseOption {
  value: StudentCourse;
  shortLabel: string;
  fullLabel: string;
  program: string;
  specialization?: string;
}

export interface FacultyDepartmentOption {
  value: FacultyDepartment;
  shortLabel: string;
  fullLabel: string;
}

/**
 * Official National University Manila CCIT programs and specializations.
 * Source: national-u.edu.ph / nu.edu.ph College of Computing and Information Technologies.
 */
export const STUDENT_COURSES: CourseOption[] = [
  {
    value: 'BSCS-ML',
    shortLabel: 'BSCS-ML',
    fullLabel: 'BS Computer Science — Machine Learning',
    program: 'BS Computer Science',
    specialization: 'Machine Learning',
  },
  {
    value: 'BSCS-DF',
    shortLabel: 'BSCS-DF',
    fullLabel: 'BS Computer Science — Digital Forensics',
    program: 'BS Computer Science',
    specialization: 'Digital Forensics',
  },
  {
    value: 'BSIT-MWA',
    shortLabel: 'BSIT-MWA',
    fullLabel: 'BS Information Technology — Mobile & Web Applications',
    program: 'BS Information Technology',
    specialization: 'Mobile & Web Applications',
  },
  {
    value: 'BSIT-MAA',
    shortLabel: 'BSIT-MAA',
    fullLabel: 'BS Information Technology — Multimedia Arts & Animation',
    program: 'BS Information Technology',
    specialization: 'Multimedia Arts & Animation',
  },
  {
    value: 'ACT',
    shortLabel: 'ACT',
    fullLabel: 'Associate in Computer Technology',
    program: 'Associate in Computer Technology',
  },
  {
    value: 'MSCS',
    shortLabel: 'MSCS',
    fullLabel: 'Master of Science in Computer Science',
    program: 'Master of Science in Computer Science',
  },
  {
    value: 'MIT',
    shortLabel: 'MIT',
    fullLabel: 'Master in Information Technology',
    program: 'Master in Information Technology',
  },
];

export const FACULTY_DEPARTMENTS: FacultyDepartmentOption[] = [
  {
    value: 'IT',
    shortLabel: 'IT Faculty',
    fullLabel: 'IT Faculty Department',
  },
  {
    value: 'CS',
    shortLabel: 'CS Faculty',
    fullLabel: 'CS Faculty Department',
  },
];

const COURSE_MAP = new Map<StudentCourse, CourseOption>(
  STUDENT_COURSES.map((c) => [c.value, c])
);

const DEPT_MAP = new Map<FacultyDepartment, FacultyDepartmentOption>(
  FACULTY_DEPARTMENTS.map((d) => [d.value, d])
);

export function getCourseOption(course?: StudentCourse | string): CourseOption | undefined {
  if (!course) return undefined;
  return COURSE_MAP.get(course as StudentCourse);
}

export function getFacultyDepartmentOption(
  dept?: FacultyDepartment | string
): FacultyDepartmentOption | undefined {
  if (!dept) return undefined;
  return DEPT_MAP.get(dept as FacultyDepartment);
}

/** Compact badge label for cards, post headers, and community rows. */
export function getUserAcademicBadge(user?: Partial<User> | null): string | null {
  if (!user) return null;
  if (user.role === 'student' && user.course) {
    return getCourseOption(user.course)?.shortLabel || user.course;
  }
  if (user.role === 'teacher' && user.facultyDepartment) {
    return getFacultyDepartmentOption(user.facultyDepartment)?.shortLabel || `${user.facultyDepartment} Faculty`;
  }
  return null;
}

/** Full academic designation for profile About tabs and tooltips. */
export function getUserAcademicFullLabel(user?: Partial<User> | null): string | null {
  if (!user) return null;
  if (user.role === 'student' && user.course) {
    return getCourseOption(user.course)?.fullLabel || user.course;
  }
  if (user.role === 'teacher' && user.facultyDepartment) {
    return (
      getFacultyDepartmentOption(user.facultyDepartment)?.fullLabel ||
      `${user.facultyDepartment} Faculty Department`
    );
  }
  return null;
}
