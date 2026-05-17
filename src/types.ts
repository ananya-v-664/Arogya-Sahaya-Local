export interface Pill {
  id: string;
  name: string;
  dosage: string;
  time: 'Morning' | 'Afternoon' | 'Night';
  taken?: boolean;
}

export interface VitalLog {
  date: string;
  bp_systolic: number;
  bp_diastolic: number;
  heartRate: number;
}

export interface UserProfile {
  name: string;
  age: number;
  conditions: string[];
}

export interface HealthCamp {
  id: string;
  date: string;
  location: string;
  title: string;
}
