import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Mail, Clock, Building2, ArrowLeft, Users } from 'lucide-react';
import { useClinic } from '../store/ClinicContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
export const DoctorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useClinic();
  const doctor = state.doctors.find((d) => d.id === id);
  if (!doctor) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-slate-900">Shifokor topilmadi</h2>
        <Button className="mt-4" onClick={() => navigate('/doctors')}>
          Shifokorlar ro'yxatiga qaytish
        </Button>
      </div>);

  }
  const assignedPatients = state.patients.filter(
    (p) => p.assignedDoctorId === doctor.id
  );
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          onClick={() => navigate('/doctors')}
          className="p-2">
          
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {doctor.fullName}
          </h1>
          <p className="text-sm text-slate-500 mt-1">{doctor.specialty}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Kasbiy ma'lumotlar</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-3">
                <Building2 className="h-5 w-5 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {doctor.department}
                  </p>
                  <p className="text-xs text-slate-500">Bo'lim</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {doctor.contactDetails}
                  </p>
                  <p className="text-xs text-slate-500">Aloqa</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {doctor.availability}
                  </p>
                  <p className="text-xs text-slate-500">Standart jadval</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tezkor statistika</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                <div className="flex items-center">
                  <Users className="h-5 w-5 text-medical-600 mr-3" />
                  <span className="font-medium text-slate-700">
                    Faol bemorlar
                  </span>
                </div>
                <span className="text-xl font-bold text-slate-900">
                  {assignedPatients.length}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Tayinlangan bemorlar</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-600">
                  <thead className="bg-slate-50 text-slate-700 uppercase text-xs font-semibold border-b border-slate-200 border-t">
                    <tr>
                      <th className="px-6 py-3">Bemor ismi</th>
                      <th className="px-6 py-3">Yosh/Jinsi</th>
                      <th className="px-6 py-3">Aloqa</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {assignedPatients.length === 0 ?
                    <tr>
                        <td
                        colSpan={3}
                        className="px-6 py-8 text-center text-slate-500">
                        
                          Hozircha bu shifokorga bemorlar tayinlanmagan.
                        </td>
                      </tr> :

                    assignedPatients.map((patient) =>
                    <tr
                      key={patient.id}
                      className="hover:bg-slate-50 cursor-pointer"
                      onClick={() => navigate(`/patients/${patient.id}`)}>
                      
                          <td className="px-6 py-3 font-medium text-slate-900">
                            {patient.fullName}
                          </td>
                          <td className="px-6 py-3">
                            {patient.age} / {patient.gender}
                          </td>
                          <td className="px-6 py-3">{patient.phoneNumber}</td>
                        </tr>
                    )
                    }
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>);

};