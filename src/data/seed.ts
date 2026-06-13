import {
  ClinicState,
  Doctor,
  Patient,
  Diagnosis,
  Referral } from
'../store/types';

export const initialDoctors: Doctor[] = [];
export const initialPatients: Patient[] = [];
export const initialDiagnoses: Diagnosis[] = [];
export const initialReferrals: Referral[] = [];

export const initialSeed: ClinicState = {
  currentUser: null,
  doctors: initialDoctors,
  patients: initialPatients,
  diagnoses: initialDiagnoses,
  referrals: initialReferrals,
  auditLog: []
};