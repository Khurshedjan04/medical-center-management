import React, { useState } from 'react';
import { Search, Activity } from 'lucide-react';
import { useClinic } from '../store/ClinicContext';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { SeverityBadge } from '../components/ui/Badge';
import { formatDate } from '../lib/format';
import { canEditDiagnoses } from '../lib/rbac';
import { Button } from '../components/ui/Button';
export const Diagnoses = () => {
  const { state } = useClinic();
  const [searchTerm, setSearchTerm] = useState('');
  const filteredDiagnoses = state.diagnoses.filter((d) => {
    const patient = state.patients.find((p) => p.id === d.patientId);
    return (
      d.icdCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient &&
      patient.fullName.toLowerCase().includes(searchTerm.toLowerCase()));

  });
  const canEdit = canEditDiagnoses(state.currentUser?.role);
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Tashxislar reestri
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Barcha bemor tashxislarining umumiy ko'rinishi
          </p>
        </div>
        {canEdit &&
        <Button>
            <Activity className="h-4 w-4 mr-2" />
            Tashxis qo'yish
          </Button>
        }
      </div>

      <Card>
        <div className="p-4 border-b border-slate-200">
          <div className="relative max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <Input
              type="text"
              placeholder="ICD kodi, holat yoki bemor bo'yicha qidirish..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)} />
            
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-slate-700 uppercase text-xs font-semibold border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">ICD-10</th>
                <th className="px-6 py-4">Holat</th>
                <th className="px-6 py-4">Bemor</th>
                <th className="px-6 py-4">Jiddiyligi</th>
                <th className="px-6 py-4">Sana</th>
                <th className="px-6 py-4">Tashxis qo'ygan shifokor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDiagnoses.length === 0 ?
              <tr>
                  <td
                  colSpan={6}
                  className="px-6 py-8 text-center text-slate-500">
                  
                    Qidiruvingizga mos tashxis topilmadi.
                  </td>
                </tr> :

              filteredDiagnoses.map((diagnosis) => {
                const patient = state.patients.find(
                  (p) => p.id === diagnosis.patientId
                );
                const doctor = state.doctors.find(
                  (d) => d.id === diagnosis.doctorId
                );
                return (
                  <tr
                    key={diagnosis.id}
                    className="hover:bg-slate-50 transition-colors">
                    
                      <td className="px-6 py-4">
                        <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded text-slate-700">
                          {diagnosis.icdCode}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-900">
                        {diagnosis.title}
                      </td>
                      <td className="px-6 py-4">
                        {patient?.fullName || "Noma'lum"}
                      </td>
                      <td className="px-6 py-4">
                        <SeverityBadge severity={diagnosis.severity} />
                      </td>
                      <td className="px-6 py-4">
                        {formatDate(diagnosis.diagnosisDate)}
                      </td>
                      <td className="px-6 py-4">
                        {doctor?.fullName || "Noma'lum"}
                      </td>
                    </tr>);

              })
              }
            </tbody>
          </table>
        </div>
      </Card>
    </div>);

};