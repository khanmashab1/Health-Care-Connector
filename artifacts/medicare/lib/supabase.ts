import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { Platform } from "react-native";

const SUPABASE_URL = "https://zikbiesawrowlkhvrbmz.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inppa2JpZXNhd3Jvd2xraHZyYm16Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDM3NjI4NDcsImV4cCI6MjA1OTMzODg0N30.placeholder";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: Platform.OS === "web" ? undefined : AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

export type AppointmentStatus =
  | "Upcoming"
  | "Completed"
  | "Cancelled"
  | "Pending";

export interface Profile {
  id: string;
  name: string | null;
  phone: string | null;
  email: string | null;
  blood_type: string | null;
  city: string | null;
  province: string | null;
  age: number | null;
  gender: string | null;
  role: string | null;
}

export interface Doctor {
  user_id: string;
  name?: string | null;
  specialty: string;
  rating: number | null;
  fee: number | null;
  experience_years: number | null;
  city: string | null;
  province: string | null;
  max_patients_per_day: number | null;
  easypaisa_number: string | null;
  profile?: { name: string | null; city: string | null; province: string | null } | null;
}

export interface Appointment {
  id: string;
  patient_user_id: string;
  doctor_user_id: string;
  appointment_date: string;
  token_number: number;
  department: string | null;
  reason: string | null;
  status: AppointmentStatus;
  payment_method: string | null;
  payment_status: string | null;
  patient_full_name: string | null;
  patient_email: string | null;
  patient_phone: string | null;
  weight: string | null;
  bp: string | null;
  temperature: string | null;
  heart_rate: string | null;
  diagnosis: string | null;
  medicines: string | null;
  lab_tests: string | null;
  doctor_comments: string | null;
  doctor?: {
    name: string | null;
    specialty: string | null;
    rating: number | null;
    fee: number | null;
    city: string | null;
    province?: string | null;
  } | null;
}

export interface Review {
  id: string;
  patient_user_id: string;
  appointment_id: string | null;
  display_name: string;
  rating: number;
  comment: string;
  status: "Pending" | "Approved" | "Rejected";
  source: string;
  created_at: string;
}
