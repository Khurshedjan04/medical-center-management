import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, ChevronRight } from 'lucide-react';
import { useClinic } from '../store/ClinicContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { formatDate } from '../lib/format';
export const Patients = () => {
  const { state } = useClinic();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const filteredPatients = state.patients.filter(
    (p) =>
    p.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    state.doctors.
    find((d) => d.id === p.assignedDoctorId)?.
    fullName.toLowerCase().
    includes(searchTerm.toLowerCase())
  );
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Bemorlar</h1>
          <p className="text-sm text-slate-500 mt-1">
            Klinika bemorlarini va yozuvlarini boshqarish
          </p>
        </div>
        <Button onClick={() => navigate('/patients/new')}>
          <Plus className="h-4 w-4 mr-2" />
          Yangi bemor
        </Button>
      </div>

      <Card>
        <div className="p-4 border-b border-slate-200">
          <div className="relative max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <Input
              type="text"
              placeholder="Bemor ismi yoki tayinlangan shifokor bo'yicha qidirish..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)} />
            
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-slate-700 uppercase text-xs font-semibold border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Bemor ismi</th>
                <th className="px-6 py-4">Yosh/Jinsi</th>
                <th className="px-6 py-4">Aloqa</th>
                <th className="px-6 py-4">Tayinlangan shifokor</th>
                <th className="px-6 py-4">Ro'yxatga olingan</th>
                <th className="px-6 py-4 text-right">Harakat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredPatients.length === 0 ?
              <tr>
                  <td
                  colSpan={6}
                  className="px-6 py-8 text-center text-slate-500">
                  
                    Qidiruvingizga mos bemor topilmadi.
                  </td>
                </tr> :

              filteredPatients.map((patient) => {
                const doctor = state.doctors.find(
                  (d) => d.id === patient.assignedDoctorId
                );
                return (
                  <tr
                    key={patient.id}
                    className="hover:bg-slate-50 transition-colors group cursor-pointer"
                    onClick={() => navigate(`/patients/${patient.id}`)}>
                    
                      <td className="px-6 py-4 font-medium text-slate-900">
                        <div className="flex items-center">
                          <div className="h-8 w-8 rounded-full bg-medical-100 text-medical-700 flex items-center justify-center font-bold mr-3">
                            {patient.fullName.charAt(0)}
                          </div>
                          {patient.fullName}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {patient.age} / {patient.gender}
                      </td>
                      <td className="px-6 py-4">{patient.phoneNumber}</td>
                      <td className="px-6 py-4">
                        {doctor?.fullName || 'Tayinlanmagan'}
                      </td>
                      <td className="px-6 py-4">
                        {formatDate(patient.registrationDate)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button
                        variant="ghost"
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/patients/${patient.id}`);
                        }}>
                        
                          Profilni ko'rish <ChevronRight className="h-4 w-4 ml-1" />
                        </Button>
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