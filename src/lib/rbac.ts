import { Role } from '../store/types';

export const canManageDoctors = (role?: Role) => role === 'Administrator';
export const canManageUsers = (role?: Role) => role === 'Administrator';
export const canDeleteRecords = (role?: Role) => role === 'Administrator';
export const canViewDiagnoses = (role?: Role) =>
role === 'Administrator' || role === 'Clinician';
export const canEditDiagnoses = (role?: Role) =>
role === 'Administrator' || role === 'Clinician';
export const canViewAuditLog = (role?: Role) => role === 'Administrator';
export const canViewArchitecture = (role?: Role) => role === 'Administrator';
export const canEditPatients = (role?: Role) =>
role === 'Administrator' || role === 'Clinician' || role === 'Receptionist';