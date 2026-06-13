import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  User,
  Phone,
  MapPin,
  Calendar,
  Activity,
  AlertCircle,
  ArrowLeft } from
'lucide-react';
import { useClinic } from '../store/ClinicContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SeverityBadge } from '../components/ui/Badge';
import { formatDate } from '../lib/format';
export const PatientProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useClinic();
  const patient = state.patients.find((p) => p.id === id);
  if (!patient) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-slate-900">Bemor topilmadi</h2>
        <Button className="mt-4" onClick={() => navigate('/patients')}>
          Bemorlar ro'yxatiga qaytish
        </Button>
      </div>);

  }
  const doctor = state.doctors.find((d) => d.id === patient.assignedDoctorId);
  const patientDiagnoses = state.diagnoses.
  filter((d) => d.patientId === patient.id).
  sort(
    (a, b) =>
    new Date(b.diagnosisDate).getTime() -
    new Date(a.diagnosisDate).getTime()
  );
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          onClick={() => navigate('/patients')}
          className="p-2">
          
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {patient.fullName}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Bemor ID: {patient.id}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chap ustun: Ma'lumotlar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Shaxsiy ma'lumotlar</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-3">
                <User className="h-5 w-5 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {patient.age} yosh, {patient.gender}
                  </p>
                  <p className="text-xs text-slate-500">Demografik ma'lumotlar</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {patient.phoneNumber}
                  </p>
                  <p className="text-xs text-slate-500">Aloqa</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {patient.address}
                  </p>
                  <p className="text-xs text-slate-500">Manzil</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Calendar className="h-5 w-5 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {formatDate(patient.registrationDate)}
                  </p>
                  <p className="text-xs text-slate-500">Ro'yxatga olingan</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-rose-200 bg-rose-50">
            <CardHeader className="border-rose-100 pb-2">
              <CardTitle className="text-rose-800 flex items-center">
                <AlertCircle className="h-5 w-5 mr-2" />
                Favqulodda aloqa
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-2">
              <p className="font-medium text-rose-900">
                {patient.emergencyContact.name}
              </p>
              <p className="text-sm text-rose-700">
                {patient.emergencyContact.relationship}
              </p>
              <p className="text-sm font-medium text-rose-800 mt-2">
                {patient.emergencyContact.phone}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tayinlangan shifokor</CardTitle>
            </CardHeader>
            <CardContent>
              {doctor ?
              <div>
                  <p className="font-medium text-slate-900">
                    {doctor.fullName}
                  </p>
                  <p className="text-sm text-slate-500">{doctor.specialty}</p>
                  <p className="text-sm text-slate-500">{doctor.department}</p>
                </div> :

              <p className="text-sm text-slate-500">Shifokor tayinlanmagan</p>
              }
            </CardContent>
          </Card>
        </div>

        {/* O'ng ustun: Tibbiy tarix */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Tibbiy tarix va tashxislar</CardTitle>
              <Button variant="outline" size="sm">
                Tashxis qo'shish
              </Button>
            </CardHeader>
            <CardContent>
              {patientDiagnoses.length === 0 ?
              <div className="text-center py-12 text-slate-500">
                  <Activity className="h-12 w-12 mx-auto text-slate-300 mb-3" />
                  <p>Bu bemor uchun tashxis yozilmagan.</p>
                </div> :

              <div className="relative border-l-2 border-slate-200 ml-3 space-y-8 pb-4">
                  {patientDiagnoses.map((diagnosis) => {
                  const diagDoctor = state.doctors.find(
                    (d) => d.id === diagnosis.doctorId
                  );
                  return (
                    <div key={diagnosis.id} className="relative pl-6">
                        <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-medical-500 ring-4 ring-white" />
                        <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="text-xs font-mono bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded">
                                  {diagnosis.icdCode}
                                </span>
                                <h4 className="text-base font-semibold text-slate-900">
                                  {diagnosis.title}
                                </h4>
                              </div>
                              <p className="text-xs text-slate-500 mt-1">
                                {formatDate(diagnosis.diagnosisDate)} •
                                Tashxis qo'ygan: {diagDoctor?.fullName}
                              </p>
                            </div>
                            <SeverityBadge severity={diagnosis.severity} />
                          </div>
                          <p className="text-sm text-slate-700 mt-3">
                            {diagnosis.description}
                          </p>
                        </div>
                      </div>);

                })}
                </div>
              }
            </CardContent>
          </Card>
        </div>
      </div>
    </div>);

};