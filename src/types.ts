import { GoogleGenAI } from "@google/genai";

export const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface User {
  role: 'superadmin' | 'admin' | 'staff' | 'student';
  id: number;
  full_name: string;
  email: string;
  profile_pic: string | null;
  course_id?: number;
}

export interface Course {
  id: number;
  name: string;
}

export interface Subject {
  id: number;
  name: string;
  course_id: number;
  course_name?: string;
}

export interface Staff {
  id: number;
  full_name: string;
  email: string;
  gender: string;
  address: string;
  profile_pic: string | null;
}

export interface Student {
  id: number;
  full_name: string;
  email: string;
  gender: string;
  course_id: number;
  course_name?: string;
  session_id: number;
  address: string;
  profile_pic: string | null;
}

export interface Leave {
  id: number;
  user_id: number;
  role: string;
  date: string;
  message: string;
  status: 'Pending' | 'Approved' | 'Declined';
  created_at: string;
}

export interface Notification {
  id: number;
  message: string;
  type: 'student' | 'staff';
  created_at: string;
}

export interface Feedback {
  id: number;
  student_id: number;
  full_name?: string;
  message: string;
  created_at: string;
}
