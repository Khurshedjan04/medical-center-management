import React, { useState } from 'react';
import { Printer, FileText, Activity } from 'lucide-react';
import { useClinic } from '../store/ClinicContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { formatDate } from '../lib/format';
export const Reports = () => {
  const { state } = useClinic();
  const [selectedPatientId, setSelectedPatientId] = useState<string>('');
  const handlePrint = () => {
    window.print();
  };
  const patient = state.patients.find((p) => p.id === selectedPatientId);
  const patientDiagnoses = patient ?
  state.diagnoses.filter((d) => d.patientId === patient.id) :
  [];
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 no-print">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Tashxis hisobotlari
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Chop etish uchun bemor tarixini yaratish
          </p>
        </div>
        <Button onClick={handlePrint} disabled={!patient}>
          <Printer className="h-4 w-4 mr-2" />
          Hisobotni chop etish
        </Button>
      </div>

      <Card className="no-print mb-6">
        <CardContent className="pt-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Hisobot yaratish uchun bemorni tanlang
          </label>
          <select
            className="w-full max-w-md rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-medical-500"
            value={selectedPatientId}
            onChange={(e) => setSelectedPatientId(e.target.value)}>
            
            <option value="">-- Bemorni tanlang --</option>
            {state.patients.map((p) =>
            <option key={p.id} value={p.id}>
                {p.fullName} (ID: {p.id})
              </option>
            )}
          </select>
        </CardContent>
      </Card>

      {patient ?
      <div className="bg-white p-8 border border-slate-200 shadow-sm rounded-xl print:border-none print:shadow-none print:p-0">
          <div className="border-b-2 border-slate-800 pb-6 mb-6 flex justify-between items-end">
            <div>
              <div className="flex items-center mb-2">
                <Activity className="h-8 w-8 text-medical-700 mr-2 print:text-black" />
                <h1 className="text-2xl font-bold text-slate-900">
                  CareTrack Klinika
                </h1>
              </div>
              <p className="text-slate-500 text-sm">
                Rasmiy tibbiy yozuv hisoboti
              </p>
            </div>
            <div className="text-right text-sm text-slate-600">
              <p>Yaratildi: {formatDate(new Date().toISOString())}</p>
              <p>So'rovchi: {state.currentUser?.name}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 border-b border-slate-200 pb-1">
                Bemor tafsilotlari
              </h3>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-medium text-slate-700 w-24 inline-block">
                    Ismi:
                  </span>{' '}
                  {patient.fullName}
                </p>
                <p>
                  <span className="font-medium text-slate-700 w-24 inline-block">
                    Bemor ID:
                  </span>{' '}
                  {patient.id}
                </p>
                <p>
                  <span className="font-medium text-slate-700 w-24 inline-block">
                    Yoshi:
                  </span>{' '}
                  {patient.age} yosh ({patient.gender})
                </p>
                <p>
                  <span className="font-medium text-slate-700 w-24 inline-block">
                    Aloqa:
                  </span>{' '}
                  {patient.phoneNumber}
                </p>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 border-b border-slate-200 pb-1">
                Birlamchi tibbiy yordam
              </h3>
              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-medium text-slate-700 w-32 inline-block">
                    Tayinlangan shifokor:
                  </span>{' '}
                  {state.doctors.find((d) => d.id === patient.assignedDoctorId)?.
                fullName || "Yo'q"}
                </p>
                <p>
                  <span className="font-medium text-slate-700 w-32 inline-block">
                    Ro'yxatga olingan:
                  </span>{' '}
                  {formatDate(patient.registrationDate)}
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-200 pb-1">
              Tashxis tarixi
            </h3>
            {patientDiagnoses.length === 0 ?
          <p className="text-sm text-slate-500 italic">
                Bu bemor uchun tashxis yozilmagan.
              </p> :

          <div className="space-y-6">
                {patientDiagnoses.map((diagnosis) =>
            <div
              key={diagnosis.id}
              className="border border-slate-200 rounded-lg p-4 print:border-slate-300">
              
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-bold text-slate-900">
                          {diagnosis.title}
                        </h4>
                        <p className="text-xs font-mono text-slate-500 mt-1">
                          ICD-10: {diagnosis.icdCode}
                        </p>
                      </div>
                      <span className="text-sm font-medium px-2 py-1 bg-slate-100 rounded print:border print:border-slate-300">
                        {diagnosis.severity}
                      </span>
                    </div>
                    <p className="text-sm text-slate-700 mt-2">
                      {diagnosis.description}
                    </p>
                    <div className="mt-3 text-xs text-slate-500 flex justify-between">
                      <span>
                        Tashxis qo'yilgan: {formatDate(diagnosis.diagnosisDate)}
                      </span>
                      <span>
                        Kim tomonidan:{' '}
                        {
                  state.doctors.find((d) => d.id === diagnosis.doctorId)?.
                  fullName
                  }
                      </span>
                    </div>
                  </div>
            )}
              </div>
          }
          </div>

          <div className="mt-16 pt-8 border-t border-slate-200 text-center text-xs text-slate-400">
            <p>
              Ushbu hujjat maxfiy tibbiy ma'lumotlarni o'z ichiga oladi.
              Ruxsatsiz oshkor qilish taqiqlanadi.
            </p>
            <p>CareTrack Klinika • Tibbiyot markazi bulvari 123 • (555) 019-8273</p>
          </div>
        </div> :

      <div className="text-center py-12 text-slate-500 no-print">
          <FileText className="h-12 w-12 mx-auto text-slate-300 mb-3" />
          <p>
            Tashxis hisobotini ko'rish va chop etish uchun yuqoridan bemorni tanlang.
          </p>
        </div>
      }
    </div>);

};