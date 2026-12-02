import mongoose, { Schema, Document } from 'mongoose';
import {
  STUDENT_COURSES,
  FACULTY_DEPARTMENTS,
  StudentCourse,
  FacultyDepartment,
} from '../utils/academic';

export { STUDENT_COURSES, FACULTY_DEPARTMENTS };
export type { StudentCourse, FacultyDepartment };

export interface IUser extends Document {
  name: string;
  email: string;
  firebaseUid: string;
  authProvider: 'password' | 'google.com' | 'github.com' | 'microsoft.com';
  emailVerified: boolean;
  role: 'student' | 'teacher' | 'admin';
  course?: StudentCourse;
  facultyDepartment?: FacultyDepartment;
  bio?: string;
  profilePicture?: string;
  contactInformation?: string;
  onboardingCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    firebaseUid: { type: String, required: true, unique: true },
    authProvider: {
      type: String,
      enum: ['password', 'google.com', 'github.com', 'microsoft.com'],
      default: 'password',
    },
    emailVerified: { type: Boolean, default: false },
    role: {
      type: String,
      enum: ['student', 'teacher', 'admin'],
      default: 'student',
    },
    course: {
      type: String,
      enum: [...STUDENT_COURSES],
    },
    facultyDepartment: {
      type: String,
      enum: [...FACULTY_DEPARTMENTS],
    },
    bio: { type: String },
    profilePicture: { type: String },
    contactInformation: { type: String },
    onboardingCompleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<IUser>('User', UserSchema);
