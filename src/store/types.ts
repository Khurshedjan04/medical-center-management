export type Role = 'Administrator' | 'Clinician' | 'Receptionist';

export interface User {
  id: string;
  name: string;
  role: Role;
}

export interface Doctor {
  id: string;
  fullName: string;
  specialty: string;
  department: string;
  contactDetails: string;
  availability: string;
}

export interface Patient {
  id: string;
  fullName: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phoneNumber: string;
  address: string;
  assignedDoctorId: string;
  registrationDate: string;
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
}

export type Severity = 'Mild' | 'Moderate' | 'Severe' | 'Critical';

export interface Diagnosis {
  id: string;
  patientId: string;
  icdCode: string;
  title: string;
  description: string;
  severity: Severity;
  diagnosisDate: string;
  doctorId: string;
}

export interface Referral {
  id: string;
  patientId: string;
  fromDoctorId: string;
  toDepartment: string;
  toDoctorId?: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Completed' | 'Cancelled';
  date: string;
}

export interface AuditEntry {
  id: string;
  actorName: string;
  actorRole: Role;
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'LOGIN';
  resource: 'Doctor' | 'Patient' | 'Diagnosis' | 'Referral' | 'System';
  resourceId?: string;
  timestamp: string;
  details: string;
}

export interface ClinicState {
  currentUser: User | null;
  doctors: Doctor[];
  patients: Patient[];
  diagnoses: Diagnosis[];
  referrals: Referral[];
  auditLog: AuditEntry[];
}