export const STUDENT_COURSES = [
  'BSCS-ML',
  'BSCS-DF',
  'BSIT-MWA',
  'BSIT-MAA',
  'ACT',
  'MSCS',
  'MIT',
] as const;

export type StudentCourse = (typeof STUDENT_COURSES)[number];

export const FACULTY_DEPARTMENTS = ['IT', 'CS'] as const;

export type FacultyDepartment = (typeof FACULTY_DEPARTMENTS)[number];
