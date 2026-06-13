import React from 'react';
import {
  Settings,
  Server,
  Database,
  Shield,
  FolderTree,
  Code } from
'lucide-react';
import { useClinic } from '../store/ClinicContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { canViewArchitecture } from '../lib/rbac';
import { Navigate } from 'react-router-dom';
export const Architecture = () => {
  const { state } = useClinic();
  if (!canViewArchitecture(state.currentUser?.role)) {
    return <Navigate to="/" replace />;
  }
  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Tizim arxitekturasi va hujjatlar
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Ishlab chiqarish backend dizayni, sxemasi va API spetsifikatsiyalari
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Server className="h-5 w-5 mr-2 text-medical-600" />
              Texnologiyalar to'plami tavsiyalari
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-slate-900">Frontend</h4>
              <p className="text-sm text-slate-600 mt-1">
                React 18, TypeScript, Tailwind CSS, React Router, Context API
                (Holat), Lucide Icons. Vercel yoki AWS CloudFront'da joylashtirilgan.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900">Backend</h4>
              <p className="text-sm text-slate-600 mt-1">
                Node.js bilan Express.js. RESTful arxitekturasi. Mahalliy server port 3001 da ishlaydi.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900">Ma'lumotlar bazasi</h4>
              <p className="text-sm text-slate-600 mt-1">
                Hozircha JSON formatidagi fayl (server/data.json). CRUD amallari atomik yozishlar orqali boshqariladi.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900">Autentifikatsiya</h4>
              <p className="text-sm text-slate-600 mt-1">
                Role bo'yicha autentifikatsiya (Administrator, Shifokor, Qabulxona). Holat Context orqali boshqariladi.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="h-5 w-5 mr-2 text-medical-600" />
              Xavfsizlik va HIPAA talablari
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600">
              <li>
                <strong className="text-slate-900">Tinch holatdagi ma'lumotlar:</strong>{' '}
                PostgreSQL ma'lumotlar bazasi jildlari uchun AES-256 shifrlash (Kelajakda).
              </li>
              <li>
                <strong className="text-slate-900">Harakatdagi ma'lumotlar:</strong> Barcha API aloqalari uchun TLS 1.3
                majburiy (Kelajakda).
              </li>
              <li>
                <strong className="text-slate-900">Audit yozuvlari:</strong>{' '}
                PHI (Himoyalangan sog'liq ma'lumotlari) dagi har bir o'qish/yozish harakati uchun
                faqat qo'shiladigan o'zgarmas audit jurnallari.
              </li>
              <li>
                <strong className="text-slate-900">RBAC:</strong> Barcha
                endpointlarda qat'iy Rollarga asoslangan ruxsatni boshqarish (Role-Based Access Control).
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Database className="h-5 w-5 mr-2 text-medical-600" />
            Ma'lumotlar bazasi tuzilmasi
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 font-mono text-sm overflow-x-auto">
            <pre className="text-slate-700">
              {`[Users]
id
name
role (Enum: Administrator, Clinician, Receptionist)

[Doctors]
id
full_name
specialty
department
contact_details
availability

[Patients]
id
assigned_doctor_id (FK -> Doctors.id)
full_name
age
gender
phone
address
emergency_contact

[Diagnoses]
id
patient_id (FK -> Patients.id)
doctor_id (FK -> Doctors.id)
icd_code
title
description
severity
diagnosis_date

[Referrals]
id
patient_id (FK -> Patients.id)
from_doctor_id (FK -> Doctors.id)
to_doctor_id (FK -> Doctors.id)
to_department
reason
status (Enum: Pending, Approved, Completed, Cancelled)
date

[AuditLog]
id
actorName
actorRole
action (Enum: CREATE, UPDATE, DELETE, LOGIN)
resource (Enum: Doctor, Patient, Diagnosis, Referral, System)
resourceId
timestamp
details`}
            </pre>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Code className="h-5 w-5 mr-2 text-medical-600" />
            REST API Endpointlari
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="px-6 py-3 font-semibold">Metod</th>
                  <th className="px-6 py-3 font-semibold">Endpoint</th>
                  <th className="px-6 py-3 font-semibold">Tavsif</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-6 py-3 font-mono text-emerald-600 font-bold">
                    POST
                  </td>
                  <td className="px-6 py-3 font-mono text-slate-800">
                    /api/auth/login
                  </td>
                  <td className="px-6 py-3">Foydalanuvchi tizimga kirishi</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-mono text-blue-600 font-bold">
                    GET
                  </td>
                  <td className="px-6 py-3 font-mono text-slate-800">
                    /api/patients
                  </td>
                  <td className="px-6 py-3">
                    Bemorlar ro'yxatini olish (qidiruv bilan)
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-mono text-emerald-600 font-bold">
                    POST
                  </td>
                  <td className="px-6 py-3 font-mono text-slate-800">
                    /api/patients
                  </td>
                  <td className="px-6 py-3">Yangi bemorni ro'yxatga olish</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-mono text-blue-600 font-bold">
                    GET
                  </td>
                  <td className="px-6 py-3 font-mono text-slate-800">
                    /api/diagnoses
                  </td>
                  <td className="px-6 py-3">Bemorlarning tibbiy tarixini olish</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-mono text-emerald-600 font-bold">
                    POST
                  </td>
                  <td className="px-6 py-3 font-mono text-slate-800">
                    /api/diagnoses
                  </td>
                  <td className="px-6 py-3">Yangi tashxis qo'shish</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-mono text-blue-600 font-bold">
                    GET
                  </td>
                  <td className="px-6 py-3 font-mono text-slate-800">
                    /api/audit
                  </td>
                  <td className="px-6 py-3">Tizim audit jurnallarini olish</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>);

};