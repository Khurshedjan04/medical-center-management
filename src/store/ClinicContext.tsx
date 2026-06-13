import React, { useEffect, createContext, useContext, useReducer } from 'react';
import {
  ClinicState,
  User,
  Doctor,
  Patient,
  Diagnosis,
  Referral,
  AuditEntry } from
'./types';
import { api } from '../api';

const emptyState: ClinicState = {
  currentUser: null,
  doctors: [],
  patients: [],
  diagnoses: [],
  referrals: [],
  auditLog: []
};

export type Action =
{
  type: 'LOGIN';
  payload: User;
} |
{
  type: 'LOGOUT';
} |
{
  type: 'SET_DOCTORS';
  payload: Doctor[];
} |
{
  type: 'SET_PATIENTS';
  payload: Patient[];
} |
{
  type: 'SET_DIAGNOSES';
  payload: Diagnosis[];
} |
{
  type: 'SET_REFERRALS';
  payload: Referral[];
} |
{
  type: 'SET_AUDIT_LOG';
  payload: AuditEntry[];
} |
{
  type: 'ADD_DOCTOR';
  payload: Doctor;
} |
{
  type: 'UPDATE_DOCTOR';
  payload: Doctor;
} |
{
  type: 'DELETE_DOCTOR';
  payload: string;
} |
{
  type: 'ADD_PATIENT';
  payload: Patient;
} |
{
  type: 'UPDATE_PATIENT';
  payload: Patient;
} |
{
  type: 'DELETE_PATIENT';
  payload: string;
} |
{
  type: 'ADD_DIAGNOSIS';
  payload: Diagnosis;
} |
{
  type: 'UPDATE_DIAGNOSIS';
  payload: Diagnosis;
} |
{
  type: 'DELETE_DIAGNOSIS';
  payload: string;
} |
{
  type: 'ADD_REFERRAL';
  payload: Referral;
} |
{
  type: 'UPDATE_REFERRAL';
  payload: Referral;
} |
{
  type: 'DELETE_REFERRAL';
  payload: string;
} |
{
  type: 'ADD_AUDIT';
  payload: AuditEntry;
} |
{
  type: 'LOAD_ALL';
  payload: Omit<ClinicState, 'currentUser'>;
};

const ClinicContext = createContext<{
  state: ClinicState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

const clinicReducer = (state: ClinicState, action: Action): ClinicState => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        currentUser: action.payload
      };
    case 'LOGOUT':
      return {
        ...state,
        currentUser: null
      };
    case 'LOAD_ALL':
      return {
        ...state,
        doctors: action.payload.doctors,
        patients: action.payload.patients,
        diagnoses: action.payload.diagnoses,
        referrals: action.payload.referrals,
        auditLog: action.payload.auditLog,
      };
    case 'SET_DOCTORS':
      return { ...state, doctors: action.payload };
    case 'SET_PATIENTS':
      return { ...state, patients: action.payload };
    case 'SET_DIAGNOSES':
      return { ...state, diagnoses: action.payload };
    case 'SET_REFERRALS':
      return { ...state, referrals: action.payload };
    case 'SET_AUDIT_LOG':
      return { ...state, auditLog: action.payload };
    case 'ADD_DOCTOR':
      return {
        ...state,
        doctors: [...state.doctors, action.payload]
      };
    case 'UPDATE_DOCTOR':
      return {
        ...state,
        doctors: state.doctors.map((d) =>
        d.id === action.payload.id ? action.payload : d
        )
      };
    case 'DELETE_DOCTOR':
      return {
        ...state,
        doctors: state.doctors.filter((d) => d.id !== action.payload)
      };
    case 'ADD_PATIENT':
      return {
        ...state,
        patients: [...state.patients, action.payload]
      };
    case 'UPDATE_PATIENT':
      return {
        ...state,
        patients: state.patients.map((p) =>
        p.id === action.payload.id ? action.payload : p
        )
      };
    case 'DELETE_PATIENT':
      return {
        ...state,
        patients: state.patients.filter((p) => p.id !== action.payload)
      };
    case 'ADD_DIAGNOSIS':
      return {
        ...state,
        diagnoses: [...state.diagnoses, action.payload]
      };
    case 'UPDATE_DIAGNOSIS':
      return {
        ...state,
        diagnoses: state.diagnoses.map((d) =>
        d.id === action.payload.id ? action.payload : d
        )
      };
    case 'DELETE_DIAGNOSIS':
      return {
        ...state,
        diagnoses: state.diagnoses.filter((d) => d.id !== action.payload)
      };
    case 'ADD_REFERRAL':
      return {
        ...state,
        referrals: [...state.referrals, action.payload]
      };
    case 'UPDATE_REFERRAL':
      return {
        ...state,
        referrals: state.referrals.map((r) =>
        r.id === action.payload.id ? action.payload : r
        )
      };
    case 'DELETE_REFERRAL':
      return {
        ...state,
        referrals: state.referrals.filter((r) => r.id !== action.payload)
      };
    case 'ADD_AUDIT':
      return {
        ...state,
        auditLog: [action.payload, ...state.auditLog]
      };
    default:
      return state;
  }
};

export const ClinicProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [state, dispatch] = useReducer(
    clinicReducer,
    emptyState,
    (initial) => {
      // Restore user from localStorage on reload
      const storedUser = localStorage.getItem('caretrack_user');
      if (storedUser) {
        try {
          return { ...initial, currentUser: JSON.parse(storedUser) };
        } catch (e) {
          console.error('Saqlangan foydalanuvchini o\'qishda xatolik', e);
        }
      }
      return initial;
    }
  );

  // Save current user to localStorage
  useEffect(() => {
    if (state.currentUser) {
      localStorage.setItem('caretrack_user', JSON.stringify(state.currentUser));
    } else {
      localStorage.removeItem('caretrack_user');
    }
  }, [state.currentUser]);

  // Load all data from backend when user logs in
  useEffect(() => {
    if (state.currentUser) {
      const loadData = async () => {
        try {
          const [doctors, patients, diagnoses, referrals, auditLog] = await Promise.all([
            api.getDoctors(),
            api.getPatients(),
            api.getDiagnoses(),
            api.getReferrals(),
            api.getAuditLog(),
          ]);
          dispatch({
            type: 'LOAD_ALL',
            payload: { doctors, patients, diagnoses, referrals, auditLog }
          });
        } catch (err) {
          console.error('Serverdan ma\'lumot yuklashda xatolik:', err);
        }
      };
      loadData();
    }
  }, [state.currentUser]);

  return (
    <ClinicContext.Provider
      value={{
        state,
        dispatch
      }}>
      
      {children}
    </ClinicContext.Provider>);

};
export const useClinic = () => {
  const context = useContext(ClinicContext);
  if (!context) throw new Error('useClinic must be used within ClinicProvider');
  return context;
};